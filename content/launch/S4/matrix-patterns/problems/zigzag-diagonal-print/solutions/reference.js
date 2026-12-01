const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), m = Number(data[1]);
// Cell (i, j) is token 2 + i * m + j.
const cell = (i, j) => data[2 + i * m + j];
const lines = [];
// Diagonal d holds the cells with i + j = d, for d = 0 .. n + m - 2.
for (let d = 0; d <= n + m - 2; d++) {
  const line = [];
  if (d % 2 === 0) {
    // Up-right: start at the lowest cell of the diagonal.
    let i = Math.min(d, n - 1), j = d - i;
    for (; i >= 0 && j < m; i--, j++) line.push(cell(i, j));
  } else {
    // Down-left: start at the rightmost cell of the diagonal.
    let j = Math.min(d, m - 1), i = d - j;
    for (; i < n && j >= 0; i++, j--) line.push(cell(i, j));
  }
  lines.push(line.join(" "));
}
process.stdout.write(lines.join("\n") + "\n");
