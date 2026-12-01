const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the sum of the cells on the outer border of the grid g, each cell counted once.
function borderSum(g) {
  let total = 0;
  // TODO: your code here
  return total;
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
process.stdout.write(String(borderSum(g)) + "\n");
