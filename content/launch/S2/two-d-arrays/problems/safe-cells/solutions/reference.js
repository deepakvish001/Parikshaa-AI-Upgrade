const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The 4 neighbours: up, down, left, right.
const dr = [-1, 1, 0, 0];
const dc = [0, 0, -1, 1];

// Return a new grid: every '.' becomes the number of mines among its 4 neighbours, '*' stays.
function markCounts(g) {
  const n = g.length;
  const m = g[0].length;
  const result = [];
  for (let r = 0; r < n; r++) {
    const row = g[r].split("");
    for (let c = 0; c < m; c++) {
      if (g[r][c] === "*") continue;
      let mines = 0;
      for (let k = 0; k < 4; k++) {
        const nr = r + dr[k];
        const nc = c + dc[k];
        if (nr < 0 || nr >= n || nc < 0 || nc >= m) continue;
        if (g[nr][nc] === "*") mines++;
      }
      row[c] = String(mines);
    }
    result.push(row.join(""));
  }
  return result;
}

const n = Number(data[0]);
const g = data.slice(2, 2 + n);
process.stdout.write(markCounts(g).join("\n") + "\n");
