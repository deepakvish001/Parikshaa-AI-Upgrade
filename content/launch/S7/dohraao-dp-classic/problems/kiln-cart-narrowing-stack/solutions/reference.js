const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function richestStack(W, d, w, p) {
  const n = d.length;
  const tops = Array.from({ length: n }, () => new Int32Array(W + 1));
  let best = 0;
  for (let i = 0; i < n; i++) {
    if (w[i] > W) continue;
    tops[i][w[i]] = p[i];
    for (let j = 0; j < i; j++) {
      if (d[j] < d[i]) continue;
      for (let c = w[i] + 1; c <= W; c++)
        if (tops[j][c - w[i]] && tops[j][c - w[i]] + p[i] > tops[i][c]) tops[i][c] = tops[j][c - w[i]] + p[i];
    }
    for (let c = 0; c <= W; c++) if (tops[i][c] > best) best = tops[i][c];
  }
  return best;
}

const n = data[0], W = data[1];
const d = [], w = [], p = [];
for (let i = 0; i < n; i++) d.push(data[2 + 3 * i]), w.push(data[3 + 3 * i]), p.push(data[4 + 3 * i]);
console.log(richestStack(W, d, w, p));
