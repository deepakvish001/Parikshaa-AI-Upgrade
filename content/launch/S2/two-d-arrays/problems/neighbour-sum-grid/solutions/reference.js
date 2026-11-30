const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The 4 neighbours: up, down, left, right.
const dr = [-1, 1, 0, 0];
const dc = [0, 0, -1, 1];

// Return a new grid: s[r][c] is the sum of the neighbours of (r, c) inside the grid, not the cell itself.
function neighbourSums(g) {
  const n = g.length;
  const m = g[0].length;
  const s = [];
  for (let r = 0; r < n; r++) s.push(new Array(m).fill(0));
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < m; c++) {
      let total = 0;
      for (let k = 0; k < 4; k++) {
        const nr = r + dr[k];
        const nc = c + dc[k];
        if (nr < 0 || nr >= n || nc < 0 || nc >= m) continue;
        total += g[nr][nc];
      }
      s[r][c] = total;
    }
  }
  return s;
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
const s = neighbourSums(g);
process.stdout.write(s.map((row) => row.join(" ")).join("\n") + "\n");
