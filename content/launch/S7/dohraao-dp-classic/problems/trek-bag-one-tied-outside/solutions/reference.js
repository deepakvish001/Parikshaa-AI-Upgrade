const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestUse(W, T, w, v) {
  const free = new Array(W + 1).fill(0), tied = new Array(W + 1).fill(0);
  for (let i = 0; i < w.length; i++) {
    const x = w[i];
    for (let c = W; c >= x; c--) tied[c] = Math.max(tied[c], tied[c - x] + v[i]);
    if (x <= T)
      for (let c = 0; c <= W; c++) tied[c] = Math.max(tied[c], free[c] + v[i]);
    for (let c = W; c >= x; c--) free[c] = Math.max(free[c], free[c - x] + v[i]);
  }
  return Math.max(free[W], tied[W]);
}

const [n, W, T] = data;
const w = [], v = [];
for (let i = 0; i < n; i++) w.push(data[3 + 2 * i]), v.push(data[4 + 2 * i]);
console.log(bestUse(W, T, w, v));
