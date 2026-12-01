const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The column (from 0) of the biggest value in row. On a tie, the first one wins.
function firstMaxIndex(row) {
  let bestC = 0;
  for (let c = 1; c < row.length; c++) {
    if (row[c] > row[bestC]) bestC = c;
  }
  return bestC;
}

// cols[r] is the first max column of row r. Return [row, column] of the biggest cell,
// the first one in row-major order on a tie.
function overallBest(g, cols) {
  let bestR = 0;
  let bestC = cols[0];
  for (let r = 1; r < g.length; r++) {
    const c = cols[r];
    if (g[r][c] > g[bestR][bestC]) {
      bestR = r;
      bestC = c;
    }
  }
  return [bestR, bestC];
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
const cols = new Array(n);
const out = [];
for (let r = 0; r < n; r++) {
  const c = firstMaxIndex(g[r]);
  cols[r] = c;
  out.push(g[r][c] + " " + (c + 1));
}
const best = overallBest(g, cols);
out.push((best[0] + 1) + " " + (best[1] + 1));
process.stdout.write(out.join("\n") + "\n");
