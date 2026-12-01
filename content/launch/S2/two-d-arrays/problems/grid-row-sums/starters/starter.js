const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return n numbers: box r holds the total of row r of the grid g.
function rowSums(g) {
  const n = g.length;
  const sums = new Array(n).fill(0);
  // TODO: your code here
  return sums;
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
const sums = rowSums(g);
process.stdout.write(sums.join("\n") + "\n");
