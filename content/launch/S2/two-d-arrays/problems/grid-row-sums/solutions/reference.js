const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// sums[r] is the total of row r. Every row starts again from 0.
function rowSums(g) {
  const n = g.length;
  const m = g[0].length;
  const sums = new Array(n).fill(0);
  for (let r = 0; r < n; r++) {
    let total = 0;
    for (let c = 0; c < m; c++) total += g[r][c];
    sums[r] = total;
  }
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
