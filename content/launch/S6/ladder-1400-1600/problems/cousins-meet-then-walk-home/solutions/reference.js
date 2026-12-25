const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function leaveTime(grid, k) {
  const r = grid.length, c = grid[0].length;
  const flat = grid.join("");
  const dist = [];
  for (const letter of "ABG") {
    const d = new Int32Array(r * c).fill(-1);
    const start = flat.indexOf(letter);
    d[start] = 0;
    const queue = [start];
    for (let i = 0; i < queue.length; i++) {
      const cell = queue[i], a = Math.floor(cell / c), b = cell % c;
      for (const [x, y] of [[a + 1, b], [a - 1, b], [a, b + 1], [a, b - 1]]) {
        if (x < 0 || y < 0 || x >= r || y >= c || flat[x * c + y] === "#" || d[x * c + y] >= 0) continue;
        d[x * c + y] = d[cell] + 1;
        queue.push(x * c + y);
      }
    }
    dist.push(d);
  }
  let best = -1;
  for (let cell = 0; cell < r * c; cell++) {
    const a = dist[0][cell], b = dist[1][cell], g = dist[2][cell];
    if (a < 0 || b < 0 || g < 0) continue;
    const total = k * Math.max(a, b) + g;
    if (best < 0 || total < best) best = total;
  }
  return best;
}

console.log(leaveTime(data.slice(3), Number(data[2])));
