const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// roads holds the pairs [a, b]. Return the fewest minutes, or -1.
function fewestMinutes(n, roads, s, h) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (const [a, b] of roads) {
    adj[a].push(b);
    adj[b].push(a);
  }
  const d = new Int32Array(n + 1).fill(-1);
  d[s] = 0;
  const queue = [s];
  for (let at = 0; at < queue.length; at++) {
    const u = queue[at];
    for (const v of adj[u]) {
      if (d[v] < 0) {
        d[v] = d[u] + 1;
        queue.push(v);
      }
    }
  }
  if (d[1] < 0 || d[h] < 0) return -1;
  return d[1] + d[h];
}

const [n, m, s, h] = data;
const roads = [];
for (let i = 0; i < m; i++) roads.push([data[4 + 2 * i], data[5 + 2 * i]]);
console.log(fewestMinutes(n, roads, s, h));
