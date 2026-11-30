const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], m = data[pos++], k = data[pos++], t = data[pos++];
// D is (n + 2) x (m + 2), stored flat: D[i][j] is d[i * W + j]. The spare row and column
// let D[r2 + 1][c2 + 1] exist when a sheet reaches the last row or column.
const W = m + 2;
const d = new Int32Array((n + 2) * W);
for (let s = 0; s < k; s++) {
  const r1 = data[pos++], c1 = data[pos++], r2 = data[pos++], c2 = data[pos++];
  d[r1 * W + c1] += 1;
  d[r1 * W + c2 + 1] -= 1;
  d[(r2 + 1) * W + c1] -= 1;
  d[(r2 + 1) * W + c2 + 1] += 1;
}
let exact = 0, covered = 0;
for (let i = 1; i <= n; i++) {
  for (let j = 1; j <= m; j++) {
    const at = i * W + j;
    d[at] += d[at - 1] + d[at - W] - d[at - W - 1];
    if (d[at] === t) exact++;
    if (d[at] > 0) covered++;
  }
}
process.stdout.write(exact + " " + covered + "\n");
