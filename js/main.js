// Animación de aparición al hacer scroll
const images = document.querySelectorAll("section img");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
});

images.forEach(img => observer.observe(img));

// Tooltip con prompt al pasar el mouse
images.forEach(img => {
  img.addEventListener("mouseenter", () => {
    const prompt = img.getAttribute("data-prompt");
    if (prompt) {
      const tooltip = document.createElement("div");
      tooltip.className = "tooltip";
      tooltip.innerText = prompt;
      document.body.appendChild(tooltip);

      const rect = img.getBoundingClientRect();
      tooltip.style.left = rect.left + window.scrollX + rect.width / 2 + "px";
      tooltip.style.top = rect.bottom + window.scrollY + 10 + "px";

      img._tooltip = tooltip;
    }
  });

  img.addEventListener("mouseleave", () => {
    if (img._tooltip) {
      img._tooltip.remove();
      img._tooltip = null;
    }
  });
});
