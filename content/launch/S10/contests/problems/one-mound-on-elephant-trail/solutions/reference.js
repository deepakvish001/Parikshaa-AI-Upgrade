const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// h[0..n-1] are the heights of the markers. Return the smallest total climb.
function minClimb(n, h) {
  const up = (a, b) => Math.max(0, b - a);
  let total = 0;
  let best = 0;
  for (let i = 0; i + 1 < n; i++) total += up(h[i], h[i + 1]);
  for (let i = 0; i < n; i++) {
    let before = 0;
    let after = 0;
    if (i > 0) before += up(h[i - 1], h[i]);
    if (i < n - 1) before += up(h[i], h[i + 1]);
    if (i > 0 && i < n - 1) after = up(h[i - 1], h[i + 1]);
    best = Math.max(best, before - after);
  }
  return total - best;
}

const n = data[0];
console.log(String(minClimb(n, data.slice(1, n + 1))));
