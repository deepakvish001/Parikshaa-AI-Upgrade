const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function safestRoute(grid) {
  const r = grid.length, c = grid[0].length;
  const flat = grid.join("");
  const spread = (dist, queue, gap, k) => {
    for (let i = 0; i < queue.length; i++) {
      const cell = queue[i];
      for (const t of [cell - c, cell + c, cell % c > 0 ? cell - 1 : -1, cell % c + 1 < c ? cell + 1 : -1]) {
        if (t < 0 || t >= r * c || dist[t] >= 0 || (gap && gap[t] < k)) continue;
        dist[t] = dist[cell] + 1;
        queue.push(t);
      }
    }
    return dist[r * c - 1];
  };
  const gap = new Int32Array(r * c).fill(-1);
  const water = [];
  for (let i = 0; i < r * c; i++)
    if (flat[i] === "W") {
      gap[i] = 0;
      water.push(i);
    }
  spread(gap, water, null, 0);
  let low = 1, high = r + c, safety = -1, length = -1;
  while (low <= high) {
    const mid = (low + high) >> 1;
    let got = -1;
    if (gap[0] >= mid) {
      const moves = new Int32Array(r * c).fill(-1);
      moves[0] = 0;
      got = spread(moves, [0], gap, mid);
    }
    if (got >= 0) {
      safety = mid;
      length = got;
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }
  return [safety, length];
}

console.log(safestRoute(data.slice(2)).join(" "));
