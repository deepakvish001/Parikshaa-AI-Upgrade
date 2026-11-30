const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Every row of g is some 0s followed by some 1s. Return the row number (counting from 1)
// with the most 1s; on a tie the first such row; -1 if the grid has no 1 at all.
function rowWithMostOnes(g) {
  // TODO: your code here
  return 0;
}

let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[pos++]);
  const m = Number(data[pos++]);
  const g = [];
  for (let i = 0; i < n; i++) {
    const row = new Array(m);
    for (let c = 0; c < m; c++) row[c] = Number(data[pos++]);
    g.push(row);
  }
  out.push(String(rowWithMostOnes(g)));
}
process.stdout.write(out.join("\n") + "\n");
