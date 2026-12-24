const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// rows holds n strings of . # T @. Return [row, column, steps].
function nearestTreasure(rows) {
  const n = rows.length, m = rows[0].length;
  const cells = rows.join("");
  const dist = new Int32Array(n * m).fill(-1);
  const queue = [cells.indexOf("@")];
  dist[queue[0]] = 0;
  for (let head = 0; head < queue.length; head++) {
    const v = queue[head];
    const r = Math.floor(v / m), c = v % m;
    for (const [a, b] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
      const u = a * m + b;
      if (a >= 0 && a < n && b >= 0 && b < m && cells[u] !== "#" && dist[u] < 0) {
        dist[u] = dist[v] + 1;
        queue.push(u);
      }
    }
  }
  let best = -1;
  for (let v = 0; v < n * m; v++) {
    if (cells[v] === "T" && dist[v] >= 0 && (best < 0 || dist[v] < dist[best])) best = v;
  }
  if (best < 0) return [-1, -1, -1];
  return [Math.floor(best / m) + 1, (best % m) + 1, dist[best]];
}

const n = Number(data[0]);
console.log(nearestTreasure(data.slice(2, 2 + n)).join(" "));
