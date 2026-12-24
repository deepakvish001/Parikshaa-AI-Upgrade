const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// rows holds n strings of . K E R B. Return the fewest moves, or -1.
function safeWalk(rows) {
  const n = rows.length, m = rows[0].length;
  const cells = rows.join("");
  const dr = [1, -1, 0, 0, 1, 1, -1, -1], dc = [0, 0, 1, -1, 1, -1, 1, -1];
  const danger = new Uint8Array(n * m);
  for (let d = 0; d < 8; d++) {
    const want = d < 4 ? "R" : "B";
    const lit = new Uint8Array(n * m);
    for (let i = 0; i < n; i++) {
      const r = dr[d] >= 0 ? i : n - 1 - i, a = r - dr[d];
      if (a < 0 || a >= n) continue;
      for (let j = 0; j < m; j++) {
        const c = dc[d] >= 0 ? j : m - 1 - j, b = c - dc[d];
        if (b < 0 || b >= m) continue;
        const prev = a * m + b;
        const piece = cells[prev];
        const hit = piece === "R" || piece === "B" ? piece === want : lit[prev];
        if (hit) lit[r * m + c] = danger[r * m + c] = 1;
      }
    }
  }
  const dist = new Int32Array(n * m).fill(-1);
  const queue = [cells.indexOf("K")];
  dist[queue[0]] = 0;
  for (let head = 0; head < queue.length; head++) {
    const v = queue[head];
    if (cells[v] === "E") return dist[v];
    const r = Math.floor(v / m), c = v % m;
    for (let d = 0; d < 8; d++) {
      const a = r + dr[d], b = c + dc[d];
      if (a < 0 || a >= n || b < 0 || b >= m) continue;
      const u = a * m + b;
      if (dist[u] < 0 && !danger[u] && (cells[u] === "." || cells[u] === "E")) {
        dist[u] = dist[v] + 1;
        queue.push(u);
      }
    }
  }
  return -1;
}

const n = Number(data[0]);
console.log(safeWalk(data.slice(2, 2 + n)));
