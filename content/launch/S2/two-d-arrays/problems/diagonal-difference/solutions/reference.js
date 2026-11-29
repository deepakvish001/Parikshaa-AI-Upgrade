const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// mainSum walks g[i][i]; otherSum walks g[i][n - 1 - i]. Sums stay below 2^53, so Number is exact.
function diagonalDifference(g) {
  const n = g.length;
  let mainSum = 0;
  let otherSum = 0;
  for (let i = 0; i < n; i++) {
    mainSum += g[i][i];
    otherSum += g[i][n - 1 - i];
  }
  return Math.abs(mainSum - otherSum);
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
