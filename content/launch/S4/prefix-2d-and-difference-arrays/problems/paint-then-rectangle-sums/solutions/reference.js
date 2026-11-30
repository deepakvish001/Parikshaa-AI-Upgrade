const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], m = data[pos++], k = data[pos++], q = data[pos++];
// Every total here is at most 5 * 10^4 * 10^5 * 10^6 = 5 * 10^15, below 2^53, so a Number is exact
// as long as no single sum goes past that: P is built from a row running sum, never as 2 P's added.
const W = m + 2;
const D = new Float64Array((n + 2) * W);
for (let t = 0; t < k; t++) {
  const r1 = data[pos++], c1 = data[pos++], r2 = data[pos++], c2 = data[pos++], v = data[pos++];
  D[r1 * W + c1] += v;
  D[r1 * W + c2 + 1] -= v;
  D[(r2 + 1) * W + c1] -= v;
  D[(r2 + 1) * W + c2 + 1] += v;
}
// g: the paint on each tile; P: the paint on all tiles of rows 1..i and columns 1..j.
const g = new Float64Array((n + 1) * (m + 1));
const P = new Float64Array((n + 1) * (m + 1));
const w = m + 1;
for (let i = 1; i <= n; i++) {
  let rowD = 0, rowG = 0;
  for (let j = 1; j <= m; j++) {
    rowD += D[i * W + j];
    g[i * w + j] = g[(i - 1) * w + j] + rowD;
    rowG += g[i * w + j];
    P[i * w + j] = P[(i - 1) * w + j] + rowG;
  }
}
const out = [];
for (let t = 0; t < q; t++) {
  const r1 = data[pos++], c1 = data[pos++], r2 = data[pos++], c2 = data[pos++];
  const top = P[r2 * w + c2] - P[(r1 - 1) * w + c2];
  const left = P[r2 * w + c1 - 1] - P[(r1 - 1) * w + c1 - 1];
  out.push(top - left);
}
process.stdout.write(out.join("\n") + "\n");
