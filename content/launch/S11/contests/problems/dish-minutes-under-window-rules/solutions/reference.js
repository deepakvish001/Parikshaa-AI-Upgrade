const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// rules[j] = [l, r, lo, hi]. Return the best worth, or null when there is no plan.
function bestPlan(u, g, rules) {
  const n = u.length, source = n + 1, sink = n + 2, size = n + 3;
  const head = Array.from({ length: size }, () => []);
  const to = [], room = [], price = [];
  const arc = (a, b, r, p) => {
    head[a].push(to.length);
    to.push(b);
    room.push(r);
    price.push(p);
    head[b].push(to.length);
    to.push(a);
    room.push(0);
    price.push(-p);
  };
  const BIG = 1000000000;
  for (let t = 1; t <= n; t++) {
    arc(t - 1, t, BIG, u[t - 1]);
    arc(t, t - 1, BIG, 0);
  }
  for (const [l, r, lo, hi] of rules) {
    arc(l - 1, r, BIG, hi);
    arc(r, l - 1, BIG, -lo);
  }
  for (let v = 0; v <= n; v++) {
    const b = (v ? g[v - 1] : 0) - (v < n ? g[v] : 0);
    if (b > 0) arc(v, sink, b, 0);
    else if (b < 0) arc(source, v, -b, 0);
  }
  const pi = new Array(size).fill(0);
  let changed = true;
  for (let round = 0; round <= size && changed; round++) {
    changed = false;
    for (let a = 0; a < size; a++)
      for (const e of head[a])
        if (room[e] && pi[a] + price[e] < pi[to[e]]) {
          pi[to[e]] = pi[a] + price[e];
          changed = true;
        }
  }
  if (changed) return null;
  let total = 0;
  while (true) {
    const dist = new Array(size).fill(Infinity);
    const come = new Array(size).fill(-1);
    const done = new Array(size).fill(false);
    dist[source] = 0;
    while (true) {
      let a = -1;
      for (let v = 0; v < size; v++) if (!done[v] && dist[v] < Infinity && (a < 0 || dist[v] < dist[a])) a = v;
      if (a < 0) break;
      done[a] = true;
      for (const e of head[a]) {
        if (!room[e]) continue;
        const b = to[e];
        const nd = dist[a] + pi[a] + price[e] - pi[b];
        if (nd < dist[b]) {
          dist[b] = nd;
          come[b] = e;
        }
      }
    }
    if (dist[sink] === Infinity) break;
    for (let v = 0; v < size; v++) if (dist[v] < Infinity) pi[v] += dist[v];
    let add = BIG;
    for (let v = sink; v !== source; v = to[come[v] ^ 1]) add = Math.min(add, room[come[v]]);
    for (let v = sink; v !== source; v = to[come[v] ^ 1]) {
      room[come[v]] -= add;
      room[come[v] ^ 1] += add;
    }
    total += add * pi[sink];
  }
  return total;
}

const [n, m] = data;
const u = data.slice(2, 2 + n);
const g = data.slice(2 + n, 2 + 2 * n);
const rules = [];
for (let j = 0; j < m; j++) rules.push(data.slice(2 + 2 * n + 4 * j, 6 + 2 * n + 4 * j));
const best = bestPlan(u, g, rules);
console.log(best === null ? "NO" : String(best));
