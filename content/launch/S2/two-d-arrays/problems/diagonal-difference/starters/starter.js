const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return |sum of the main diagonal - sum of the other diagonal| of the n x n grid g.
function diagonalDifference(g) {
  const n = g.length;
  // TODO: your code here
  return 0;
}

const n = Number(data[0]);
const g = [];
let k = 1;
for (let r = 0; r < n; r++) {
  const row = new Array(n);
  for (let c = 0; c < n; c++) row[c] = Number(data[k++]);
  g.push(row);
}
process.stdout.write(String(diagonalDifference(g)) + "\n");
