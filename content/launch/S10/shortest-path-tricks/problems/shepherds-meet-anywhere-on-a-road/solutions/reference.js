const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// roads holds [u, v, len], shepherds holds [s, r]. Return twice the minute, or -1.
function earliestMeeting(n, roads, shepherds) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, len] of roads) {
    adj[u].push([v, len]);
    adj[v].push([u, len]);
  }
  const k = shepherds.length;
  const at = Array.from({ length: n + 1 }, () => new Array(k).fill(Infinity));
  shepherds.forEach(([start, ready], p) => {
    at[start][p] = ready;
    const heap = [[ready, start]];
    while (heap.length) {
      const [d, u] = heap[0];
      const last = heap.pop();
      if (heap.length) {
        let i = 0;
        while (2 * i + 1 < heap.length) {
          let c = 2 * i + 1;
          if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++;
          if (heap[c][0] >= last[0]) break;
          heap[i] = heap[c];
          i = c;
        }
        heap[i] = last;
      }
      if (d !== at[u][p]) continue;
      for (const [v, len] of adj[u]) {
        if (d + len >= at[v][p]) continue;
        at[v][p] = d + len;
        let j = heap.length;
        heap.push(null);
        while (j && d + len < heap[(j - 1) >> 1][0]) {
          heap[j] = heap[(j - 1) >> 1];
          j = (j - 1) >> 1;
        }
        heap[j] = [d + len, v];
      }
    }
  });
  let best = Infinity;
  for (let v = 1; v <= n; v++) best = Math.min(best, 2 * Math.max(...at[v]));
  for (const [u, v, len] of roads) {
    const pairs = at[u].map((a, i) => [a, at[v][i]]).sort((x, y) => y[0] - x[0] || y[1] - x[1]);
    if (pairs[0][0] === Infinity) continue;
    let behind = pairs[0][1];
    for (let i = 1; i < k; i++) {
      if (pairs[i][1] > behind) {
        best = Math.min(best, pairs[i][0] + behind + len);
        behind = pairs[i][1];
      }
    }
  }
  return best === Infinity ? -1 : best;
}

const [n, m, k] = data;
const roads = [];
for (let i = 0; i < m; i++) roads.push(data.slice(3 + 3 * i, 6 + 3 * i));
const shepherds = [];
for (let i = 0; i < k; i++) shepherds.push(data.slice(3 + 3 * m + 2 * i, 5 + 3 * m + 2 * i));
console.log(String(earliestMeeting(n, roads, shepherds)));
