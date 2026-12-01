const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
let pos = 0;
const n = Number(data[pos++]), m = Number(data[pos++]), q = Number(data[pos++]);
// P is stored flat: P[i][j] is P[i * W + j], with W = m + 1. Row 0 and column 0 stay 0.
// Totals stay under 10^15, inside the exact range of a JavaScript number (2^53).
const W = m + 1;
const P = new Float64Array((n + 1) * W);
for (let i = 1; i <= n; i++) {
  for (let j = 1; j <= m; j++) {
    P[i * W + j] = Number(data[pos++]) + P[(i - 1) * W + j] + P[i * W + j - 1] - P[(i - 1) * W + j - 1];
  }
}
const out = [];
for (let k = 0; k < q; k++) {
  const r1 = Number(data[pos++]), c1 = Number(data[pos++]), r2 = Number(data[pos++]), c2 = Number(data[pos++]);
  // Big corner block, minus the strip above, minus the strip on the left, plus the corner cut twice.
  out.push(P[r2 * W + c2] - P[(r1 - 1) * W + c2] - P[r2 * W + c1 - 1] + P[(r1 - 1) * W + c1 - 1]);
}
process.stdout.write(out.join("\n") + "\n");
