const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// r[i], c[j]: tallest stack of row i and column j. Return the grid of heights, or null if there is no model.
function buildModel(r, c, V) {
  const n = r.length;
  const m = c.length;
  if (Math.max(...r) !== Math.max(...c)) return null;
  const rows = r.map((_, i) => i).sort((x, y) => r[y] - r[x] || x - y);
  const cols = c.map((_, j) => j).sort((x, y) => c[y] - c[x] || x - y);
  const grid = r.map(() => new Array(m).fill(0));
  let low = 0;
  let high = 0;
  for (let i = 0, j = 0; i < n || j < m; ) {
    const needRow = i < n ? r[rows[i]] : -1;
    const needCol = j < m ? c[cols[j]] : -1;
    const h = Math.max(needRow, needCol);
    const a = needRow === h ? rows[i] : rows[0];
    const b = needCol === h ? cols[j] : cols[0];
    grid[a][b] = h;
    low += h;
    if (needRow === h) i++;
    if (needCol === h) j++;
  }
  for (const x of r) for (const y of c) high += Math.min(x, y);
  if (V < low || V > high) return null;
  let extra = V - low;
  for (let a = 0; a < n; a++) {
    for (let b = 0; b < m; b++) {
      const add = Math.min(extra, Math.min(r[a], c[b]) - grid[a][b]);
      grid[a][b] += add;
      extra -= add;
    }
  }
  return grid;
}

let at = 1;
const out = [];
for (let q = 0; q < data[0]; q++) {
  const [n, m, V] = data.slice(at, at + 3);
  const r = data.slice(at + 3, at + 3 + n);
  const c = data.slice(at + 3 + n, at + 3 + n + m);
  at += 3 + n + m;
  const grid = buildModel(r, c, V);
  if (grid === null) out.push("-1");
  else for (const row of grid) out.push(row.join(" "));
}
console.log(out.join("\n"));
