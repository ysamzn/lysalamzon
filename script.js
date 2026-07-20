const works = {
  posters: {
    title: "Posters",
    desc: "Here are my poster designs and promotional materials.",
    images: [
      "MAIN POSTER.png",
      "Digiart.png",
      "tiktok.png",
    ]
  },
  anime: {
    title: "Anime GFX",
    desc: "These are my anime graphic edits and creative compositions.",
    images: [
      "anime gfx 1.png",
      "anime gfx 2.png",
      "anime gfx 3.png",
      "anime gfx 4.png"
    ]
  },
  profile: {
    title: "Profile Frame",
    desc: "These are my profile frame and cover designs.",
    images: [
      "frame 1.png",
      "frame 2.png",
    ]
  },
  manipulation: {
    title: "Photo Manipulation",
    desc: "Here are my edited photo manipulation works.",
    images: [
      "phot manip 1.png",
      "phot manip 2.png",
      "phot manip 3.png",
    ]
  },
  publication: {
    title: "Publication Materials",
    desc: "These are my publication layouts and school materials.",
    images: [
      "Ramadan.png",
      "pinaka finallllll.png",
      "Pride month.png",
      "easter sunday.png",
      "kamusta postings final.png",
      "edsa revolution.png",
      "001 HN D-DAY.png",
    ]
  }
};

function showWorks(category) {
  const data = works[category];
  const title = document.getElementById("showcaseTitle");
  const desc = document.getElementById("showcaseDesc");
  const grid = document.getElementById("showcaseGrid");
  const showcase = document.getElementById("showcase");

  title.textContent = data.title;
  desc.textContent = data.desc;
  grid.innerHTML = "";

  data.images.forEach((img) => {
    const item = document.createElement("div");
    item.className = "showcase-item";
    item.innerHTML = `<img src="${img}" alt="${data.title}" onclick="expandImage(this)">`;
    grid.appendChild(item);
  });

  showcase.style.display = "block";
  showcase.scrollIntoView({ behavior: "smooth" });
}

/* Image Modal */
const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("expandedImg");
const caption = document.getElementById("caption");
const closeBtn = document.querySelector(".close");

function expandImage(img) {
  modal.style.display = "flex";
  modalImg.src = img.src;
  caption.innerHTML = img.alt;
}

closeBtn.onclick = function () {
  modal.style.display = "none";
};

modal.onclick = function (e) {
  if (e.target === modal) {
    modal.style.display = "none";
  }
};