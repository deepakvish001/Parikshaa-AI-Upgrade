const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// rows holds n strings of . # S E X. Return [safety, steps].
function safestRoute(rows) {
  const n = rows.length, m = rows[0].length, total = n * m;
  const cells = rows.join("");
  const dr = [-1, 1, 0, 0], dc = [0, 0, -1, 1];
  const danger = new Int32Array(total).fill(-1);
  const queue = [];
  for (let v = 0; v < total; v++) {
    if (cells[v] === "X") {
      danger[v] = 0;
      queue.push(v);
    }
  }
  for (let head = 0; head < queue.length; head++) {
    const v = queue[head];
    const r = Math.floor(v / m), c = v % m;
    for (let d = 0; d < 4; d++) {
      const a = r + dr[d], b = c + dc[d], u = a * m + b;
      if (a >= 0 && a < n && b >= 0 && b < m && danger[u] < 0) {
        danger[u] = danger[v] + 1;
        queue.push(u);
      }
    }
  }
  const start = cells.indexOf("S"), end = cells.indexOf("E");
  const stepsWith = (need) => {
    if (danger[start] < need) return -1;
    const dist = new Int32Array(total).fill(-1);
    dist[start] = 0;
    const todo = [start];
    for (let head = 0; head < todo.length; head++) {
      const v = todo[head];
      if (v === end) return dist[v];
      const r = Math.floor(v / m), c = v % m;
      for (let d = 0; d < 4; d++) {
        const a = r + dr[d], b = c + dc[d], u = a * m + b;
        if (a >= 0 && a < n && b >= 0 && b < m && dist[u] < 0 && danger[u] >= need && cells[u] !== "#") {
          dist[u] = dist[v] + 1;
          todo.push(u);
        }
      }
    }
    return -1;
  };
  let low = 1, high = danger[start], best = [-1, -1];
  while (low <= high) {
    const mid = (low + high) >> 1;
    const steps = stepsWith(mid);
    if (steps >= 0) {
      best = [mid, steps];
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }
  return best;
}

const n = Number(data[0]);
console.log(safestRoute(data.slice(2, 2 + n)).join(" "));
