const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return m numbers: box c holds the total of column c of the grid g.
function columnTotals(g) {
  const m = g[0].length;
  const totals = new Array(m).fill(0);
  // TODO: your code here
  return totals;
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
const totals = columnTotals(g);
process.stdout.write(totals.join(" ") + "\n");
