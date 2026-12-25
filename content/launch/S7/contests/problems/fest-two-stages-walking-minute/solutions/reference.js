const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function mostFun(a, b) {
  let music = 0;
  let comedy = 0;
  for (let i = 0; i < a.length; i++) {
    const nextMusic = Math.max(music + a[i], comedy);
    comedy = Math.max(comedy + b[i], music);
    music = nextMusic;
  }
  return Math.max(music, comedy);
}

const n = data[0];
console.log(mostFun(data.slice(1, 1 + n), data.slice(1 + n, 1 + 2 * n)));
