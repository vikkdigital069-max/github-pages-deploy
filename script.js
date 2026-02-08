function checkRepo() {
  if (!username.value || !repo.value) {
    repoStatus.innerHTML = "❌ Data belum lengkap";
    repoStatus.style.color = "red";
    return;
  }
  repoStatus.innerHTML = `✅ Repo ${username.value}/${repo.value} siap deploy`;
  repoStatus.style.color = "#00ffcc";
}

function openGitHub() {
  if (!username.value || !repo.value) return alert("Isi data dulu");
  window.open(`https://github.com/${username.value}/${repo.value}`, "_blank");
}

function openPages() {
  if (!username.value || !repo.value) return alert("Isi data dulu");
  window.open(`https://${username.value}.github.io/${repo.value}/`, "_blank");
}

async function checkPages() {
  pagesStatus.innerHTML = "⏳ Mengecek GitHub Pages...";
  pagesStatus.style.color = "#ffd700";

  try {
    const res = await fetch(
      `https://api.github.com/repos/${username.value}/${repo.value}/pages`
    );

    if (res.status === 200) {
      const data = await res.json();
      pagesStatus.innerHTML = `✅ Website ONLINE<br>
      <a href="${data.html_url}" target="_blank">${data.html_url}</a>`;
      pagesStatus.style.color = "#00ff99";
    } else {
      pagesStatus.innerHTML = "❌ Website belum online";
      pagesStatus.style.color = "#ff5555";
    }
  } catch {
    pagesStatus.innerHTML = "⚠️ Gagal koneksi GitHub";
    pagesStatus.style.color = "orange";
  }
}

function simulateDeploy() {
  deployResult.innerHTML = "⏳ Proses deploy...";
  deployResult.style.color = "#ffd700";
  setTimeout(() => {
    deployResult.innerHTML = "✅ Website berhasil ONLINE 🚀";
    deployResult.style.color = "#00ff99";
  }, 2000);
}

/* ANTI ZOOM */
document.addEventListener("keydown", e => {
  if (e.ctrlKey && ["+","-","=","0"].includes(e.key)) e.preventDefault();
});
document.addEventListener("wheel", e => {
  if (e.ctrlKey) e.preventDefault();
},{passive:false});

/* ANTI INSPECT */
document.addEventListener("contextmenu", e => e.preventDefault());
document.addEventListener("keydown", e => {
  if (
    e.key === "F12" ||
    (e.ctrlKey && e.shiftKey && ["I","J","C"].includes(e.key)) ||
    (e.ctrlKey && e.key === "U")
  ) e.preventDefault();
});

/* DETECT DEVTOOLS */
setInterval(() => {
  if (
    window.outerWidth - window.innerWidth > 160 ||
    window.outerHeight - window.innerHeight > 160
  ) {
    document.body.innerHTML =
      "<h1 style='color:#0ff;text-align:center;margin-top:40vh'>⚠️ DevTools Terdeteksi</h1>";
  }
}, 1000);