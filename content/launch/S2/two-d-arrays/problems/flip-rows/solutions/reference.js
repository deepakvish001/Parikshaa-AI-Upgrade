const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return a new grid with the rows of g in the opposite order: the last row first.
function flipUpsideDown(g) {
  const n = g.length;
  const f = [];
  for (let r = n - 1; r >= 0; r--) f.push(g[r].slice());
  return f;
}

// Return a new grid where every row of g is read from right to left.
function mirrorLeftRight(g) {
  const n = g.length;
  const m = g[0].length;
  const mir = [];
  for (let r = 0; r < n; r++) {
    const row = new Array(m);
    for (let c = 0; c < m; c++) row[c] = g[r][m - 1 - c];
    mir.push(row);
  }
  return mir;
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
const out = [];
for (const row of flipUpsideDown(g)) out.push(row.join(" "));
for (const row of mirrorLeftRight(g)) out.push(row.join(" "));
process.stdout.write(out.join("\n") + "\n");
