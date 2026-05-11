document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach((link) => {
    link.addEventListener("click", (event) => {
      const href = link.getAttribute("href");
      if (!href || href === "#") return;

      const target = document.querySelector(href);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  const revealTargets = document.querySelectorAll(
    "nav, .hero-tag, h1, .lead, .hero-offer, .doc-card, .how .section-eyebrow, .how h2, .step, footer"
  );

  revealTargets.forEach((element, index) => {
    element.setAttribute("data-reveal", "");
    element.style.setProperty("--reveal-delay", `${Math.min(index * 60, 480)}ms`);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealTargets.forEach((element) => observer.observe(element));

  const spotlightTargets = Array.from(document.querySelectorAll(".step, .hero-offer, .doc-card"));
  if (spotlightTargets.length > 0) {
    let index = 0;
    setInterval(() => {
      spotlightTargets.forEach((item) => item.classList.remove("is-pop"));
      spotlightTargets[index].classList.add("is-pop");
      index = (index + 1) % spotlightTargets.length;
    }, 2600);
  }

  const buddySvg = document.querySelector(".db-buddy-svg");
  const pupils = Array.from(document.querySelectorAll(".db-pupil"));
  const glints = Array.from(document.querySelectorAll(".db-glint"));

  const setEyeOffset = (offsetX, offsetY) => {
    pupils.forEach((pupil) => {
      const baseCx = Number(pupil.dataset.baseCx || pupil.getAttribute("cx"));
      const baseCy = Number(pupil.dataset.baseCy || pupil.getAttribute("cy"));
      pupil.setAttribute("cx", String(baseCx + offsetX));
      pupil.setAttribute("cy", String(baseCy + offsetY));
    });

    glints.forEach((glint) => {
      const baseCx = Number(glint.dataset.baseCx || glint.getAttribute("cx"));
      const baseCy = Number(glint.dataset.baseCy || glint.getAttribute("cy"));
      glint.setAttribute("cx", String(baseCx + offsetX * 0.85));
      glint.setAttribute("cy", String(baseCy + offsetY * 0.85));
    });
  };

  if (buddySvg && pupils.length > 0) {
    window.addEventListener("mousemove", (event) => {
      const viewportCenterX = window.innerWidth / 2 || 1;
      const viewportCenterY = window.innerHeight / 2 || 1;
      const deltaX = (event.clientX - viewportCenterX) / viewportCenterX;
      const deltaY = (event.clientY - viewportCenterY) / viewportCenterY;
      const normalizedX = Math.max(-1, Math.min(1, deltaX));
      const normalizedY = Math.max(-1, Math.min(1, deltaY));

      setEyeOffset(normalizedX * 2.8, normalizedY * 2.2);
    });

    window.addEventListener("mouseleave", () => {
      setEyeOffset(0, 0);
    });
  }
});
