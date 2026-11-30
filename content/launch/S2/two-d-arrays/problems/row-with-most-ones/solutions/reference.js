const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Staircase walk. Columns j .. m - 1 are 1 in the best row so far, so that row has m - j ones.
// A later row can only win if it also has a 1 at column j - 1; then we push j further left.
function rowWithMostOnes(g) {
  const n = g.length;
  const m = g[0].length;
  let j = m;
  let best = -1;
  for (let i = 0; i < n; i++) {
    if (j > 0 && g[i][j - 1] === 1) {
      while (j > 0 && g[i][j - 1] === 1) j--;
      best = i + 1;
    }
  }
  return best;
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
