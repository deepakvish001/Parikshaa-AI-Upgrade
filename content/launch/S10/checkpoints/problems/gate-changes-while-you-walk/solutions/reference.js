const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// edges is a list of [u, v]. From minute start[i] the flight boards at gate[i].
function earliestBoarding(n, edges, s, E, start, gate) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of edges) {
    near[u].push(v);
    near[v].push(u);
  }
  const dist = new Int32Array(2 * n + 2).fill(-1);
  const order = [2 * s];
  dist[2 * s] = 0;
  for (let head = 0; head < order.length; head++) {
    const v = order[head] >> 1;
    const d = dist[order[head]] + 1;
    for (const w of near[v]) {
      const nxt = 2 * w + (d & 1);
      if (dist[nxt] < 0) {
        dist[nxt] = d;
        order.push(nxt);
      }
    }
  }
  const k = start.length;
  for (let i = 0; i < k; i++) {
    const last = i === k - 1 ? E : Math.min(E, start[i + 1] - 1);
    let best = -1;
    for (let p = 0; p < 2; p++) {
      const d = dist[2 * gate[i] + p];
      if (d < 0) continue;
      let t = Math.max(d, start[i]);
      if (t % 2 !== p) t++;
      if (t <= last && (best < 0 || t < best)) best = t;
    }
    if (best >= 0) return best;
  }
  return -1;
}

const [n, m, k, s, E] = data;
const edges = [];
for (let i = 0; i < m; i++) edges.push([data[5 + 2 * i], data[6 + 2 * i]]);
const start = [];
const gate = [];
for (let i = 0; i < k; i++) {
  start.push(data[5 + 2 * m + 2 * i]);
  gate.push(data[6 + 2 * m + 2 * i]);
}
console.log(earliestBoarding(n, edges, s, E, start, gate));
