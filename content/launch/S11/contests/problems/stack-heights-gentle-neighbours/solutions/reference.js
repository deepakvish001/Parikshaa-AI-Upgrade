const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
function maxFlow(head, to, room, source, sink) {
  let total = 0;
  for (;;) {
    const level = new Array(sink + 1).fill(-1);
    level[source] = 0;
    const line = [source];
    for (let i = 0; i < line.length; i++)
      for (const e of head[line[i]])
        if (room[e] > 0 && level[to[e]] < 0) {
          level[to[e]] = level[line[i]] + 1;
          line.push(to[e]);
        }
    if (level[sink] < 0) return total;
    const at = new Array(sink + 1).fill(0);
    const send = (u, limit) => {
      if (u === sink) return limit;
      for (; at[u] < head[u].length; at[u]++) {
        const e = head[u][at[u]];
        const v = to[e];
        if (!(room[e] > 0) || level[v] !== level[u] + 1) continue;
        const got = send(v, Math.min(limit, room[e]));
        if (got > 0) {
          room[e] -= got;
          room[e ^ 1] += got;
          return got;
        }
      }
      level[u] = -1;
      return 0;
    };
    for (let got = send(source, Infinity); got > 0; got = send(source, Infinity)) total += got;
  }
}

// cost[i][x] for places 0..n-1, pairs holds [a, b, w, d] with places from 1. Return the smallest total.
function cheapestHeights(n, k, cost, pairs) {
  const far = 1000000000000;
  const steps = k - 1;
  const source = n * steps;
  const sink = source + 1;
  const head = Array.from({ length: sink + 1 }, () => []);
  const to = [];
  const room = [];
  const edge = (u, v, forward, backward = 0) => {
    head[u].push(to.length);
    to.push(v);
    room.push(forward);
    head[v].push(to.length);
    to.push(u);
    room.push(backward);
  };
  for (let i = 0; i < n; i++) {
    const base = i * steps;
    edge(source, base, cost[i][0]);
    for (let x = 1; x < steps; x++) edge(base + x - 1, base + x, cost[i][x], far);
    edge(base + steps - 1, sink, cost[i][steps]);
  }
  for (const [a, b, w, d] of pairs) {
    const u = (a - 1) * steps;
    const v = (b - 1) * steps;
    for (let x = 0; x < steps; x++) {
      edge(u + x, v + x, w, w);
      if (x >= d) {
        edge(u + x, v + x - d, far);
        edge(v + x, u + x - d, far);
      }
    }
  }
  return maxFlow(head, to, room, source, sink);
}

const [n, k, m] = data;
const cost = [];
for (let i = 0; i < n; i++) cost.push(data.slice(3 + i * k, 3 + (i + 1) * k));
const at = 3 + n * k;
const pairs = [];
for (let j = 0; j < m; j++) pairs.push(data.slice(at + 4 * j, at + 4 * j + 4));
console.log(cheapestHeights(n, k, cost, pairs));
