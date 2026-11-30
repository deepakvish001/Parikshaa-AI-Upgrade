const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Check each pair once: cell (i, j) above the diagonal against its partner (j, i) below it.
function isSymmetric(g) {
  const n = g.length;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (g[i][j] !== g[j][i]) return false;
    }
  }
  return true;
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
