const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
let pos = 0;
const n = Number(data[pos++]), m = Number(data[pos++]), k = Number(data[pos++]);
// P is stored flat: P[i][j] is P[i * W + j], with W = m + 1. Row 0 and column 0 stay 0.
// Totals stay under 10^15 in size, inside the exact range of a JavaScript number (2^53).
const W = m + 1;
const P = new Float64Array((n + 1) * W);
for (let i = 1; i <= n; i++) {
  for (let j = 1; j <= m; j++) {
    P[i * W + j] = Number(data[pos++]) + P[(i - 1) * W + j] + P[i * W + j - 1] - P[(i - 1) * W + j - 1];
  }
}
let best = P[k * W + k]; // the first square, a real one, not 0
let br = 1, bc = 1;
for (let r = 1; r <= n - k + 1; r++) {
  for (let c = 1; c <= m - k + 1; c++) {
    const r2 = r + k - 1, c2 = c + k - 1;
    const total = P[r2 * W + c2] - P[(r - 1) * W + c2] - P[r2 * W + c - 1] + P[(r - 1) * W + c - 1];
    if (total > best) { // strictly larger: ties keep the earlier row, then column
      best = total;
      br = r;
      bc = c;
    }
  }
}
process.stdout.write(best + " " + br + " " + bc + "\n");
