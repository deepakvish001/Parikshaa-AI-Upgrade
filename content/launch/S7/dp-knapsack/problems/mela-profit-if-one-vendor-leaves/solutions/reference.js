const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestWithout(n, W, width, fee) {
  const before = [new Int32Array(W + 1)];
  for (let i = 0; i < n; i++) {
    const now = before[i].slice();
    for (let c = width[i]; c <= W; c++) now[c] = Math.max(now[c], before[i][c - width[i]] + fee[i]);
    before.push(now);
  }
  const after = new Int32Array(W + 1);
  const out = new Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    let top = 0;
    for (let c = 0; c <= W; c++) top = Math.max(top, before[i][c] + after[W - c]);
    out[i] = top;
    for (let c = W; c >= width[i]; c--) after[c] = Math.max(after[c], after[c - width[i]] + fee[i]);
  }
  return out;
}

const n = data[0], W = data[1];
const width = [], fee = [];
for (let i = 0; i < n; i++) {
  width.push(data[2 + 2 * i]);
  fee.push(data[3 + 2 * i]);
}
console.log(bestWithout(n, W, width, fee).join(" "));
