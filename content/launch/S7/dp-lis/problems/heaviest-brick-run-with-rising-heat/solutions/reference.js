const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// The largest total of bricks with strictly rising heat.
function mostBricks(n, h, b) {
  const best = b.slice();
  let top = 0;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++)
      if (h[j] < h[i] && best[j] + b[i] > best[i]) best[i] = best[j] + b[i];
    top = Math.max(top, best[i]);
  }
  return top;
}

const n = data[0];
console.log(mostBricks(n, data.slice(1, n + 1), data.slice(n + 1)));
