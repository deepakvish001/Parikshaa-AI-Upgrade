const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The 4 neighbours: up, down, left, right.
const dr = [-1, 1, 0, 0];
const dc = [0, 0, -1, 1];

// A peak is strictly bigger than every neighbour it has. Missing neighbours are skipped.
function countPeaks(g) {
  const n = g.length;
  const m = g[0].length;
  let peaks = 0;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < m; c++) {
      let isPeak = true;
      for (let k = 0; k < 4; k++) {
        const nr = r + dr[k];
        const nc = c + dc[k];
        if (nr < 0 || nr >= n || nc < 0 || nc >= m) continue;
        if (g[nr][nc] >= g[r][c]) {
          isPeak = false;
          break;
        }
      }
      if (isPeak) peaks++;
    }
  }
  return peaks;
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
process.stdout.write(String(countPeaks(g)) + "\n");
