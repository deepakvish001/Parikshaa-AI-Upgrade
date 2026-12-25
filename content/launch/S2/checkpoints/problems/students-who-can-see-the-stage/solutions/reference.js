const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function seeStage(n, p, s, h) {
  let tallest = 0;
  let seen = 0;
  for (let i = 0; i < n; i++) {
    const height = h[i] + (i >= n - p ? s : 0);
    if (height > tallest) {
      seen++;
      tallest = height;
    }
  }
  return seen;
}

const [n, p, s] = data;
console.log(seeStage(n, p, s, data.slice(3, 3 + n)));
