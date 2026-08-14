const nav = document.querySelector(".nav");
const navToggle = document.getElementById("navToggle");
const navLinks = document.querySelectorAll(".nav-links a");

navToggle.addEventListener("click", () => {
  nav.classList.toggle("open");
});

navLinks.forEach((link) =>
  link.addEventListener("click", () => nav.classList.remove("open"))
);

const progress = document.getElementById("scrollProgress");
window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const height = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${height > 0 ? (scrollTop / height) * 100 : 0}%`;
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

function rollStatNum(numEl, targetStr) {
  const targets = targetStr.split("").map(Number);
  numEl.textContent = "";
  const cells = targets.map((t) => {
    const span = document.createElement("span");
    span.textContent = "0";
    numEl.appendChild(span);
    return { span, t };
  });

  const perDigit = 45;
  const stagger = 160;
  const start = performance.now();

  function frame(now) {
    const elapsed = now - start;
    let allDone = true;
    cells.forEach((c, i) => {
      const localStart = i * stagger;
      const steps = (2 + i) * 10 + c.t;
      if (elapsed < localStart) {
        allDone = false;
        return;
      }
      const step = Math.min(Math.floor((elapsed - localStart) / perDigit), steps);
      c.span.textContent = String(step % 10);
      if (step < steps) allDone = false;
    });
    if (!allDone) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

const statObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const targetStr = (el.dataset.target || "").padStart(2, "0");
      if (!/^\d+$/.test(targetStr)) return;
      const num = el.querySelector(".stat-num");
      rollStatNum(num, targetStr);
      statObserver.unobserve(el);
    });
  },
  { threshold: 0.5 }
);

document.querySelectorAll(".stat").forEach((el) => statObserver.observe(el));

const lines = [
  "cat status.txt",
  "find_targets --scope public | tee targets.txt",
  "recon -a -s subdomains+endpoints",
  "exploit --elapsed_time 13.37s",
  "root@hunt:~# still_finding_patches…",
];

const typed = document.getElementById("typed");
let lineIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
  const current = lines[lineIndex];

  if (!deleting) {
    typed.textContent = current.slice(0, ++charIndex);
    if (charIndex === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1500);
      return;
    }
    setTimeout(typeLoop, 70);
  } else {
    typed.textContent = current.slice(0, --charIndex);
    if (charIndex === 0) {
      deleting = false;
      lineIndex = (lineIndex + 1) % lines.length;
    }
    setTimeout(typeLoop, 34);
  }
}

setTimeout(typeLoop, 1600);

document.getElementById("year").textContent = new Date().getFullYear();
