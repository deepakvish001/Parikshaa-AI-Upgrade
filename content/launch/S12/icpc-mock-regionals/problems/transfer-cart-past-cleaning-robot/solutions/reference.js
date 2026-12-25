const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function fastestCart(n, bay, edges, patrol) {
  const L = patrol.length;
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of edges) {
    near[u].push(v);
    near[v].push(u);
  }
  for (let u = 1; u <= n; u++) if (bay[u - 1]) near[u].push(u);
  if (patrol[0] === 1) return -1;
  if (n === 1) return 0;
  const seen = new Uint8Array((n + 1) * L);
  seen[L] = 1;
  const queue = [[1, 0]];
  for (let head = 0; head < queue.length; head++) {
    const [u, t] = queue[head];
    const now = patrol[t % L];
    const then = patrol[(t + 1) % L];
    for (const v of near[u]) {
      if (v === then || (v !== u && now === v && then === u)) continue;
      const state = v * L + ((t + 1) % L);
      if (!seen[state]) {
        if (v === n) return t + 1;
        seen[state] = 1;
        queue.push([v, t + 1]);
      }
    }
  }
  return -1;
}

const [n, m, L] = data;
const bay = data.slice(3, 3 + n);
const edges = [];
for (let i = 0; i < m; i++) edges.push([data[3 + n + 2 * i], data[4 + n + 2 * i]]);
const patrol = data.slice(3 + n + 2 * m);
console.log(String(fastestCart(n, bay, edges, patrol)));
