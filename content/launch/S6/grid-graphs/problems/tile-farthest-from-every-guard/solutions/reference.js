const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// floor holds n strings of . # G. Return the longest wait, or -1.
function worstWait(floor) {
  const n = floor.length, m = floor[0].length;
  const cells = floor.join("");
  const dist = new Int32Array(n * m).fill(-1);
  const queue = [];
  for (let v = 0; v < n * m; v++) {
    if (cells[v] === "G") {
      dist[v] = 0;
      queue.push(v);
    }
  }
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
  let worst = 0;
  for (let v = 0; v < n * m; v++) {
    if (cells[v] !== ".") continue;
    if (dist[v] < 0) return -1;
    worst = Math.max(worst, dist[v]);
  }
  return worst;
}

const n = Number(data[0]);
console.log(worstWait(data.slice(2, 2 + n)));
