const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), k = Number(data[1]);
const p = new Array(n);
let total = 0; // stays under 2 * 10^14 in size, exact in a JavaScript number (2^53)
for (let i = 0; i < n; i++) {
  p[i] = Number(data[2 + i]);
  total += p[i];
}
// The m = n - k cards left on the table form 1 block; find the block with the smallest sum.
const m = n - k;
let win = 0;
for (let i = 0; i < m; i++) win += p[i];
let low = win;
for (let i = m; i < n; i++) {
  win += p[i] - p[i - m];
  if (win < low) low = win;
}
process.stdout.write(String(total - low) + "\n");
