const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), m = Number(data[1]);
// row[i] = total of row i, col[j] = total of column j. The totals stay under 2 * 10^14,
// inside the exact range of a JavaScript number (2^53).
const row = new Array(n).fill(0), col = new Array(m).fill(0);
let p = 2;
for (let i = 0; i < n; i++) {
  for (let j = 0; j < m; j++) {
    const x = Number(data[p++]);
    row[i] += x;
    col[j] += x;
  }
}
let count = 0;
for (let i = 0; i < n; i++) {
  const r = row[i];
  for (let j = 0; j < m; j++) if (r === col[j]) count++;
}
process.stdout.write(count + "\n");
