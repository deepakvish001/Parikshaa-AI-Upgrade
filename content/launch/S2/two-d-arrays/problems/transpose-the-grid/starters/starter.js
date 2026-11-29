const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return a new grid with m rows and n columns: row c of the answer is column c of g.
function transpose(g) {
  const n = g.length;
  const m = g[0].length;
  const t = [];
  for (let c = 0; c < m; c++) t.push(new Array(n).fill(0));
  // TODO: your code here
  return t;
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
const t = transpose(g);
process.stdout.write(t.map((row) => row.join(" ")).join("\n") + "\n");
