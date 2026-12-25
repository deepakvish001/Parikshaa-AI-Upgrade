const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// level[1..n] and cost[1..n]; road i joins u[i] and v[i]. Return the cost or -1.
function cheapestNight(n, level, cost, u, v) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < n - 1; i++) {
    adj[u[i]].push(v[i]);
    adj[v[i]].push(u[i]);
  }
  const parent = new Int32Array(n + 1);
  const order = [1];
  for (let at = 0; at < order.length; at++) {
    const x = order[at];
    for (const y of adj[x])
      if (y !== parent[x]) {
        parent[y] = x;
        order.push(y);
      }
  }
  const far = Infinity;
  const total = Array.from({ length: n + 1 }, () => [[0, far, far], [0, far, far], [0, far, far]]);
  const best = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
  for (let at = n - 1; at >= 0; at--) {
    const x = order[at];
    for (let own = 0; own < 3; own++)
      for (let up = 0; up < 3; up++) best[own][up] = own * cost[x] + total[x][own][(6 - level[x] - own - up) % 3];
    const p = parent[x];
    if (p === 0) continue;
    for (let t = 0; t < 3; t++) {
      const merged = [far, far, far];
      for (let r = 0; r < 3; r++)
        for (let y = 0; y < 3; y++) merged[(r + y) % 3] = Math.min(merged[(r + y) % 3], total[p][t][r] + best[y][t]);
      total[p][t] = merged;
    }
  }
  const answer = Math.min(best[0][0], best[1][0], best[2][0]);
  return answer < far ? answer : -1;
}

const n = data[0];
const level = [0, ...data.slice(1, n + 1)];
const cost = [0, ...data.slice(n + 1, 2 * n + 1)];
const u = [];
const v = [];
for (let at = 2 * n + 1; at + 1 < data.length; at += 2) {
  u.push(data[at]);
  v.push(data[at + 1]);
}
console.log(cheapestNight(n, level, cost, u, v));
