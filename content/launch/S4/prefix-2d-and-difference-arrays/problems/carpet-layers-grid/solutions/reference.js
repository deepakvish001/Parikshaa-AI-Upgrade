const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], m = data[pos++], k = data[pos++];
// D is (n + 2) x (m + 2), stored flat: D[i][j] is d[i * W + j]. The spare row and column
// let D[r2 + 1][c2 + 1] exist when a carpet reaches the last row or column.
const W = m + 2;
const d = new Int32Array((n + 2) * W);
for (let t = 0; t < k; t++) {
  const r1 = data[pos++], c1 = data[pos++], r2 = data[pos++], c2 = data[pos++], v = data[pos++];
  d[r1 * W + c1] += v;
  d[r1 * W + c2 + 1] -= v;
  d[(r2 + 1) * W + c1] -= v;
  d[(r2 + 1) * W + c2 + 1] += v;
}
const out = [];
for (let i = 1; i <= n; i++) {
  const row = [];
  for (let j = 1; j <= m; j++) {
    d[i * W + j] += d[i * W + j - 1] + d[(i - 1) * W + j] - d[(i - 1) * W + j - 1];
    row.push(d[i * W + j]);
  }
  out.push(row.join(" "));
}
process.stdout.write(out.join("\n") + "\n");
