const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function smallestBill(h, f, k, t) {
  const total = f.reduce((sum, x) => sum + x, 0);
  const fewest = new Int32Array(total + 1).fill(1000);
  fewest[0] = 0;
  for (let i = 0; i < h.length; i++) {
    for (let s = total; s >= 0; s--) {
      let best = 1000;
      if (s >= h[i]) best = fewest[s - h[i]];
      if (s >= f[i]) best = Math.min(best, fewest[s - f[i]] + 1);
      fewest[s] = best;
    }
  }
  for (let s = t; s <= total; s++) if (fewest[s] <= k) return s;
  return -1;
}

const n = data[0];
const h = [];
const f = [];
for (let i = 0; i < n; i++) {
  h.push(data[3 + 2 * i]);
  f.push(data[4 + 2 * i]);
}
console.log(smallestBill(h, f, data[1], data[2]));
