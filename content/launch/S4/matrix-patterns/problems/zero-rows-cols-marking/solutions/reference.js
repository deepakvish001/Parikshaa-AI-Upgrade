const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), m = Number(data[1]);
const a = [];
for (let i = 0; i < n; i++) {
  const row = new Array(m);
  for (let j = 0; j < m; j++) row[j] = Number(data[2 + i * m + j]);
  a.push(row);
}
// Does row 0 / column 0 hold an original 0? Answer before any cell changes.
let row0 = false, col0 = false;
for (let j = 0; j < m; j++) if (a[0][j] === 0) row0 = true;
for (let i = 0; i < n; i++) if (a[i][0] === 0) col0 = true;
// Row 0 and column 0 are the notebook for the other cells.
for (let i = 1; i < n; i++)
  for (let j = 1; j < m; j++)
    if (a[i][j] === 0) {
      a[i][0] = 0;
      a[0][j] = 0;
    }
for (let i = 1; i < n; i++) if (a[i][0] === 0) a[i].fill(0);
for (let j = 1; j < m; j++) if (a[0][j] === 0) for (let i = 1; i < n; i++) a[i][j] = 0;
if (row0) a[0].fill(0);
if (col0) for (let i = 0; i < n; i++) a[i][0] = 0;
process.stdout.write(a.map((r) => r.join(" ")).join("\n") + "\n");
