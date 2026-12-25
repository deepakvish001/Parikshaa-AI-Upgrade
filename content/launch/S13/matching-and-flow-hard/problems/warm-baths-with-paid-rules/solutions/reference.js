const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// rules: array of [i, j, c, p] with baths numbered from 1. Return the smallest cost.
function cheapestSetting(a, u, d, rules) {
  const n = a.length;
  const start = n + 1;
  const end = n + 2;
  const nodes = n + 3;
  const graph = Array.from({ length: nodes }, () => []);
  const to = [];
  const room = [];
  const price = [];
  const join = (x, y, cap, cost) => {
    graph[x].push(to.length);
    to.push(y);
    room.push(cap);
    price.push(cost);
    graph[y].push(to.length);
    to.push(x);
    room.push(0);
    price.push(-cost);
  };
  for (let i = 0; i < n; i++) {
    join(i + 1, 0, u[i], 0);
    join(0, i + 1, d[i], 0);
  }
  let total = 0;
  let left = 0;
  const extra = new Array(n + 1).fill(0);
  for (const [i, j, c, p] of rules) {
    const value = a[i - 1] - a[j - 1] - c;
    if (value > 0) {
      total += value * p;
      extra[j] += p;
      extra[i] -= p;
      join(j, i, p, value);
    } else {
      join(i, j, p, -value);
    }
  }
  for (let x = 0; x <= n; x++) {
    if (extra[x] > 0) {
      join(start, x, extra[x], 0);
      left += extra[x];
    } else if (extra[x] < 0) {
      join(x, end, -extra[x], 0);
    }
  }
  const high = new Array(nodes).fill(0);
  while (left > 0) {
    const dist = new Array(nodes).fill(Infinity);
    const came = new Array(nodes).fill(-1);
    const fixed = new Array(nodes).fill(false);
    dist[start] = 0;
    for (;;) {
      let x = -1;
      for (let y = 0; y < nodes; y++) {
        if (!fixed[y] && dist[y] < Infinity && (x < 0 || dist[y] < dist[x])) x = y;
      }
      if (x < 0) break;
      fixed[x] = true;
      for (const e of graph[x]) {
        if (room[e] === 0) continue;
        const y = to[e];
        const w = dist[x] + high[x] + price[e] - high[y];
        if (w < dist[y]) {
          dist[y] = w;
          came[y] = e;
        }
      }
    }
    for (let x = 0; x < nodes; x++) high[x] += Math.min(dist[x], dist[end]);
    let push = left;
    for (let x = end; x !== start; x = to[came[x] ^ 1]) push = Math.min(push, room[came[x]]);
    for (let x = end; x !== start; x = to[came[x] ^ 1]) {
      room[came[x]] -= push;
      room[came[x] ^ 1] += push;
    }
    left -= push;
    total -= push * (high[end] - high[start]);
  }
  return total;
}

const [n, m] = data;
const a = [];
const u = [];
const d = [];
for (let i = 0; i < n; i++) {
  a.push(data[2 + 3 * i]);
  u.push(data[3 + 3 * i]);
  d.push(data[4 + 3 * i]);
}
const rules = [];
for (let r = 0; r < m; r++) rules.push(data.slice(2 + 3 * n + 4 * r, 6 + 3 * n + 4 * r));
console.log(String(cheapestSetting(a, u, d, rules)));
