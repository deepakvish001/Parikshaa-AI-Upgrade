const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestHeat(grid, s, h) {
  const cols = grid[0].length;
  const keep = new Array(cols).fill(0);
  const used = new Array(cols).fill(0);
  keep[0] = s;
  for (const row of grid) {
    let a = 0;
    let b = 0;
    for (let j = 0; j < cols; j++) {
      const d = row[j];
      const x = Math.max(keep[j], a);
      const y = Math.max(used[j], b);
      a = x > 0 && x + d > 0 ? Math.min(h, x + d) : 0;
      b = y > 0 && y + d > 0 ? Math.min(h, y + d) : 0;
      b = Math.max(b, x);
      keep[j] = a;
      used[j] = b;
    }
  }
  const best = Math.max(keep[cols - 1], used[cols - 1]);
  return best > 0 ? best : -1;
}

const [r, c, s, h] = data;
const grid = [];
for (let i = 0; i < r; i++) grid.push(data.slice(4 + i * c, 4 + (i + 1) * c));
console.log(String(bestHeat(grid, s, h)));
