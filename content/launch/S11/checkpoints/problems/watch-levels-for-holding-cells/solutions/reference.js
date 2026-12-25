const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// cost[i][t-1] is the cost of level t for cell i (0-based). Cells in corridors and limits are 1-based.
// corridors: [a, b, w]. limits: [a, b, d], meaning level a - level b <= d. Return the smallest cost, or -1.
function quietestPlan(n, k, cost, corridors, limits) {
  const BIG = 1e9;
  const size = 2 + n * (k - 1);
  const graph = Array.from({ length: size }, () => []);
  const to = [];
  const cap = [];
  const link = (u, v, forward, backward = 0) => {
    graph[u].push(to.length);
    to.push(v);
    cap.push(forward);
    graph[v].push(to.length);
    to.push(u);
    cap.push(backward);
  };
  const node = (cell, t) => (t <= 1 ? 0 : t > k ? 1 : 2 + cell * (k - 1) + t - 2);
  for (let i = 0; i < n; i++) {
    for (let t = 1; t <= k; t++) link(node(i, t), node(i, t + 1), cost[i][t - 1]);
    for (let t = 2; t < k; t++) link(node(i, t + 1), node(i, t), BIG);
  }
  for (const [a, b, w] of corridors) for (let t = 2; t <= k; t++) link(node(a - 1, t), node(b - 1, t), w, w);
  for (const [a, b, d] of limits)
    for (let t = 1; t <= k; t++) {
      const u = node(a - 1, t);
      const v = node(b - 1, t - d);
      if (v !== 0) link(u, v, BIG);
    }
  let flow = 0;
  while (true) {
    const level = new Int32Array(size).fill(-1);
    level[0] = 0;
    const queue = [0];
    for (let h = 0; h < queue.length; h++)
      for (const e of graph[queue[h]])
        if (cap[e] > 0 && level[to[e]] < 0) {
          level[to[e]] = level[queue[h]] + 1;
          queue.push(to[e]);
        }
    if (level[1] < 0) return flow;
    const nxt = new Int32Array(size);
    let path = [];
    let u = 0;
    while (true) {
      if (u === 1) {
        let push = BIG;
        for (const e of path) push = Math.min(push, cap[e]);
        for (const e of path) {
          cap[e] -= push;
          cap[e ^ 1] += push;
        }
        flow += push;
        if (flow >= BIG) return -1;
        path = [];
        u = 0;
        continue;
      }
      const edges = graph[u];
      let i = nxt[u];
      while (i < edges.length && !(cap[edges[i]] > 0 && level[to[edges[i]]] === level[u] + 1)) i++;
      nxt[u] = i;
      if (i < edges.length) {
        path.push(edges[i]);
        u = to[edges[i]];
      } else if (u === 0) {
        break;
      } else {
        level[u] = -1;
        u = to[path.pop() ^ 1];
        nxt[u]++;
      }
    }
  }
}

let at = 0;
const next = () => data[at++];
const [n, k, m, r] = [next(), next(), next(), next()];
const cost = Array.from({ length: n }, () => Array.from({ length: k }, next));
const corridors = Array.from({ length: m }, () => [next(), next(), next()]);
const limits = Array.from({ length: r }, () => [next(), next(), next()]);
console.log(String(quietestPlan(n, k, cost, corridors, limits)));
