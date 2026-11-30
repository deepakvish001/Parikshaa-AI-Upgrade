const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Up, down, left, right as (row change, column change).
const DR = [-1, 1, 0, 0];
const DC = [0, 0, -1, 1];

// A land cell is lone when none of its 4 neighbours inside the map is land.
function countLone(g) {
  const n = g.length;
  const m = g[0].length;
  let lone = 0;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < m; c++) {
      if (g[r][c] !== "#") continue;
      let friends = 0;
      for (let k = 0; k < 4; k++) {
        const nr = r + DR[k];
        const nc = c + DC[k];
        if (nr >= 0 && nr < n && nc >= 0 && nc < m && g[nr][nc] === "#") friends++;
      }
      if (friends === 0) lone++;
    }
  }
  return lone;
}

// A cell is on the border when it is in the first or last row (n) or the first or last column (m).
function countBorder(g) {
  const n = g.length;
  const m = g[0].length;
  let border = 0;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < m; c++) {
      if (g[r][c] === "#" && (r === 0 || r === n - 1 || c === 0 || c === m - 1)) border++;
    }
  }
  return border;
}

const n = Number(data[0]);
const g = [];
for (let r = 0; r < n; r++) g.push(data[2 + r]);
process.stdout.write(countLone(g) + " " + countBorder(g) + "\n");
