const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function fewestPlanks(grid, reach) {
  const r = grid.length, c = grid[0].length, big = 1000000000;
  const steps = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  const best = new Array(r * c).fill(big);
  best[0] = 0;
  let now = [0];
  for (let planks = 0; now.length; planks++) {
    const later = [];
    for (let h = 0; h < now.length; h++) {
      const cell = now[h];
      if (best[cell] < planks) continue;
      const i = Math.floor(cell / c), j = cell % c;
      for (const [a, b] of steps) {
        for (let d = 1; d <= reach; d++) {
          const x = i + a * d, y = j + b * d;
          if (x < 0 || x >= r || y < 0 || y >= c) break;
          const cost = planks + (d > 1 ? 1 : 0);
          if (grid[x][y] === "." && cost < best[x * c + y]) {
            best[x * c + y] = cost;
            (d === 1 ? now : later).push(x * c + y);
          }
        }
      }
    }
    now = later;
  }
  return best[r * c - 1] < big ? best[r * c - 1] : -1;
}

const r = Number(data[0]);
console.log(fewestPlanks(data.slice(3, 3 + r), Number(data[2])));
