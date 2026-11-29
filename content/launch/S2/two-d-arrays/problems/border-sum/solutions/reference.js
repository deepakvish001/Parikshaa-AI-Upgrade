const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The first and the last row count whole; every middle row counts only its two end cells.
function borderSum(g) {
  const n = g.length;
  const m = g[0].length;
  let total = 0;
  for (let r = 0; r < n; r++) {
    if (r === 0 || r === n - 1) {
      for (let c = 0; c < m; c++) total += g[r][c];
    } else {
      total += g[r][0];
      if (m > 1) total += g[r][m - 1];
    }
  }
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
