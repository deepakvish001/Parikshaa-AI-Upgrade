const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The new grid has m rows and n columns. New row i is old column i, read from the bottom up,
// so new cell (i, j) comes from old cell (n - 1 - j, i).
function rotateClockwise(g) {
  const n = g.length;
  const m = g[0].length;
  const res = [];
  for (let i = 0; i < m; i++) {
    const row = new Array(n);
    for (let j = 0; j < n; j++) row[j] = g[n - 1 - j][i];
    res.push(row);
  }
  return res;
}

const n = Number(data[0]);
const m = Number(data[1]);
const g = [];
let k = 2;
for (let r = 0; r < n; r++) {
  const row = new Array(m);
  for (let c = 0; c < m; c++) row[c] = Number(data[k++]);
  g.push(row);
}
const res = rotateClockwise(g);
process.stdout.write(res.map((row) => row.join(" ")).join("\n") + "\n");
