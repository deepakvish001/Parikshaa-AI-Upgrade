const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// rows holds n strings of . # S E. Return the fewest steps, or -1.
function shortestSneak(rows, k) {
  const n = rows.length, m = rows[0].length, wide = k + 1;
  const cells = rows.join("");
  const dist = new Int32Array(n * m * wide).fill(-1);
  const queue = [cells.indexOf("S") * wide];
  dist[queue[0]] = 0;
  for (let head = 0; head < queue.length; head++) {
    const state = queue[head];
    const v = Math.floor(state / wide), used = state % wide;
    if (cells[v] === "E") return dist[state];
    const r = Math.floor(v / m), c = v % m;
    for (const [a, b] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
      if (a < 0 || a >= n || b < 0 || b >= m) continue;
      const u = a * m + b;
      const wall = cells[u] === "#" ? 1 : 0;
      if (wall && (cells[v] === "#" || used === k)) continue;
      const nxt = u * wide + used + wall;
      if (dist[nxt] < 0) {
        dist[nxt] = dist[state] + 1;
        queue.push(nxt);
      }
    }
  }
  return -1;
}

const n = Number(data[0]);
console.log(shortestSneak(data.slice(3, 3 + n), Number(data[2])));
