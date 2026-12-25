const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function cheapestPlan(n, days, cost, rules, shares) {
  const huge = 2 ** 50;
  const size = 2 + n * (days - 1);
  const to = [];
  const cap = [];
  const out = Array.from({ length: size }, () => []);
  const node = (i, d) => (d === 1 ? 0 : d === days + 1 ? 1 : 2 + i * (days - 1) + d - 2);
  const edge = (u, v, forward, backward) => {
    if (u === v) return;
    out[u].push(to.length);
    to.push(v);
    cap.push(forward);
    out[v].push(to.length);
    to.push(u);
    cap.push(backward);
  };
  for (let i = 0; i < n; i++)
    for (let d = 1; d <= days; d++) edge(node(i, d), node(i, d + 1), cost[i][d - 1], huge);
  for (const [x, y, g] of rules)
    for (let d = 1; d <= days; d++) edge(node(x - 1, d), d + g <= days ? node(y - 1, d + g) : 1, huge, 0);
  for (const [u, v, w] of shares)
    for (let d = 2; d <= days; d++) edge(node(u - 1, d), node(v - 1, d), w, w);
  let total = 0;
  while (total < huge) {
    const level = new Int32Array(size).fill(-1);
    level[0] = 0;
    const queue = [0];
    for (let h = 0; h < queue.length; h++) {
      const u = queue[h];
      for (const e of out[u])
        if (cap[e] > 0 && level[to[e]] < 0) {
          level[to[e]] = level[u] + 1;
          queue.push(to[e]);
        }
    }
    if (size < 2 || level[1] < 0) break;
    const used = new Int32Array(size);
    const path = [];
    let u = 0;
    while (total < huge) {
      if (u === 1) {
        let push = huge;
        for (const e of path) push = Math.min(push, cap[e]);
        total += push;
        let first = -1;
        for (let k = 0; k < path.length; k++) {
          cap[path[k]] -= push;
          cap[path[k] ^ 1] += push;
          if (first < 0 && cap[path[k]] === 0) first = k;
        }
        u = to[path[first] ^ 1];
        path.length = first;
        continue;
      }
      while (used[u] < out[u].length) {
        const e = out[u][used[u]];
        if (cap[e] > 0 && level[to[e]] === level[u] + 1) break;
        used[u]++;
      }
      if (used[u] < out[u].length) {
        path.push(out[u][used[u]]);
        u = to[path[path.length - 1]];
      } else {
        level[u] = -1;
        if (!path.length) break;
        u = to[path.pop() ^ 1];
        used[u]++;
      }
    }
  }
  return total < huge ? total : -1;
}

const [n, days, a, s] = data;
let at = 4;
const cost = [];
for (let i = 0; i < n; i++, at += days) cost.push(data.slice(at, at + days));
const rules = [];
for (let i = 0; i < a; i++, at += 3) rules.push(data.slice(at, at + 3));
const shares = [];
for (let i = 0; i < s; i++, at += 3) shares.push(data.slice(at, at + 3));
console.log(String(cheapestPlan(n, days, cost, rules, shares)));
