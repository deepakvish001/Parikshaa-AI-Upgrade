const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// routes holds the pairs [a, b]. Return the earliest good hour on island n, or -1.
function earliestHour(n, routes, k) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (const [a, b] of routes) {
    adj[a].push(b);
    adj[b].push(a);
  }
  const d = new Int32Array((n + 1) * k).fill(-1);
  d[k] = 0;
  const queue = [k];
  for (let at = 0; at < queue.length; at++) {
    const state = queue[at];
    const u = Math.floor(state / k);
    const nr = ((state % k) + 1) % k;
    for (const v of adj[u]) {
      const next = v * k + nr;
      if (d[next] < 0) {
        d[next] = d[state] + 1;
        queue.push(next);
      }
    }
  }
  return d[n * k];
}

const [n, m, k] = data;
const routes = [];
for (let i = 0; i < m; i++) routes.push([data[3 + 2 * i], data[4 + 2 * i]]);
console.log(earliestHour(n, routes, k));
