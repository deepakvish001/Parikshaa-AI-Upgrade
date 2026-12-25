const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// grid holds the rows. Return the fewest right turns, or -1.
function fewestRightTurns(grid) {
  const r = grid.length;
  const c = grid[0].length;
  const flat = grid.join("");
  const start = flat.indexOf("S");
  const end = flat.indexOf("T");
  const dx = [-1, 0, 1, 0];
  const dy = [0, 1, 0, -1];
  const d = new Int32Array(4 * r * c).fill(1000000000);
  // one list for each number of right turns, handled in order
  let level = [];
  for (let h = 0; h < 4; h++) {
    d[start * 4 + h] = 0;
    level.push(start * 4 + h);
  }
  for (let cost = 0; level.length > 0; cost++) {
    const later = [];
    while (level.length > 0) {
      const state = level.pop();
      if (d[state] !== cost) continue;
      const cell = state >> 2;
      const h = state & 3;
      const i = Math.floor(cell / c);
      const j = cell % c;
      for (const turn of [0, 3, 1]) {
        const nh = (h + turn) % 4;
        const x = i + dx[nh];
        const y = j + dy[nh];
        if (x < 0 || x >= r || y < 0 || y >= c || flat[x * c + y] === "#") continue;
        const next = (x * c + y) * 4 + nh;
        const price = turn === 1 ? 1 : 0;
        if (cost + price < d[next]) {
          d[next] = cost + price;
          (price ? later : level).push(next);
        }
      }
    }
    level = later;
  }
  const best = Math.min(d[end * 4], d[end * 4 + 1], d[end * 4 + 2], d[end * 4 + 3]);
  return best < 1000000000 ? best : -1;
}

console.log(fewestRightTurns(data.slice(2)));
