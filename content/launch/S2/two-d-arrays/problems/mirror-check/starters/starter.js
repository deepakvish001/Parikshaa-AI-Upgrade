const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return true if g[i][j] === g[j][i] for every i and j, else false.
function isSymmetric(g) {
  const n = g.length;
  // TODO: your code here
  return false;
}

const n = Number(data[0]);
const g = [];
let k = 1;
for (let i = 0; i < n; i++) {
  const row = new Array(n);
  for (let j = 0; j < n; j++) row[j] = Number(data[k++]);
  g.push(row);
}
process.stdout.write((isSymmetric(g) ? "YES" : "NO") + "\n");
