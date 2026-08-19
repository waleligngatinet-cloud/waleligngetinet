
const progress = document.querySelector('.progress');
window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${Math.max(0, Math.min(100, window.scrollY / max * 100))}%`;
});
