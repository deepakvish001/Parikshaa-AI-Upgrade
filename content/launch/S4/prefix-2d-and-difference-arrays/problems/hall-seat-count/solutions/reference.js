const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
let pos = 0;
const n = Number(data[pos++]), m = Number(data[pos++]), q = Number(data[pos++]);
// P is stored flat: P[i][j] is P[i * W + j], with W = m + 1. Row 0 and column 0 stay 0.
const W = m + 1;
const P = new Int32Array((n + 1) * W);
for (let i = 1; i <= n; i++) {
  const row = data[pos++];
  for (let j = 1; j <= m; j++) {
    const seat = row[j - 1] === "." ? 1 : 0; // count the free seats, not the taken ones
    P[i * W + j] = seat + P[(i - 1) * W + j] + P[i * W + j - 1] - P[(i - 1) * W + j - 1];
  }
}
const out = [];
for (let k = 0; k < q; k++) {
  const r1 = Number(data[pos++]), c1 = Number(data[pos++]), r2 = Number(data[pos++]), c2 = Number(data[pos++]);
  // Up to (r2, c2), minus the rows before r1, minus the columns before c1, plus the corner.
  out.push(P[r2 * W + c2] - P[(r1 - 1) * W + c2] - P[r2 * W + c1 - 1] + P[(r1 - 1) * W + c1 - 1]);
}
process.stdout.write(out.join("\n") + "\n");
