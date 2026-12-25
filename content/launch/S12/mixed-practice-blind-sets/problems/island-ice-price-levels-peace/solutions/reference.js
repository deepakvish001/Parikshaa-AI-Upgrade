const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const BIG = 1000000000000;

// cost[i][j] is island i at level j + 1; each rule is [t, u, v, w]. Return the total or -1.
function leastTrouble(n, K, cost, rules) {
  const nodes = n * (K - 1) + 2;
  const at = Array.from({ length: nodes }, () => []);
  const to = [], cap = [];
  const node = (i, k) => (k === 1 ? 0 : k > K ? 1 : 2 + i * (K - 1) + k - 2);
  function join(a, b, forward, backward) {
    at[a].push(to.length); to.push(b); cap.push(forward);
    at[b].push(to.length); to.push(a); cap.push(backward);
  }
  for (let i = 0; i < n; i++)
    for (let k = 1; k <= K; k++) join(node(i, k), node(i, k + 1), cost[i][k - 1], BIG);
  for (const [t, u, v, w] of rules) {
    if (t === 1) for (let k = 2; k <= K; k++) join(node(u - 1, k), node(v - 1, k), w, 0);
    else for (let k = Math.max(1, w + 2); k <= K; k++) join(node(u - 1, k), node(v - 1, k - w), BIG, 0);
  }
  let level, pointer;
  function push(a, limit) {
    if (a === 1) return limit;
    for (; pointer[a] < at[a].length; pointer[a]++) {
      const e = at[a][pointer[a]], b = to[e];
      if (cap[e] > 0 && level[b] === level[a] + 1) {
        const got = push(b, Math.min(limit, cap[e]));
        if (got > 0) {
          cap[e] -= got;
          cap[e ^ 1] += got;
          return got;
        }
      }
    }
    return 0;
  }
  let flow = 0;
  while (flow < BIG) {
    level = new Array(nodes).fill(-1);
    level[0] = 0;
    const queue = [0];
    for (let head = 0; head < queue.length; head++)
      for (const e of at[queue[head]])
        if (cap[e] > 0 && level[to[e]] < 0) {
          level[to[e]] = level[queue[head]] + 1;
          queue.push(to[e]);
        }
    if (level[1] < 0) break;
    pointer = new Array(nodes).fill(0);
    while (flow < BIG) {
      const got = push(0, BIG);
      if (got === 0) break;
      flow += got;
    }
  }
  return flow >= BIG ? -1 : flow;
}

const [n, K, m] = data;
const cost = [];
for (let i = 0; i < n; i++) cost.push(data.slice(3 + i * K, 3 + (i + 1) * K));
const rules = [];
for (let r = 0; r < m; r++) rules.push(data.slice(3 + n * K + 4 * r, 7 + n * K + 4 * r));
console.log(leastTrouble(n, K, cost, rules));
