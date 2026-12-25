const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

class Net {
  constructor(n) {
    this.g = Array.from({ length: n }, () => []);
    this.to = [];
    this.cap = [];
    this.level = [];
  }
  add(u, v, c, back = 0) {
    const e = this.to.length;
    this.g[u].push(e);
    this.to.push(v);
    this.cap.push(c);
    this.g[v].push(e + 1);
    this.to.push(u);
    this.cap.push(back);
    return e;
  }
  flow(s, t) {
    const { g, to, cap } = this;
    const n = g.length;
    let total = 0;
    for (;;) {
      const level = new Int32Array(n).fill(-1);
      level[s] = 0;
      const q = [s];
      for (let h = 0; h < q.length; h++)
        for (const e of g[q[h]])
          if (cap[e] > 0 && level[to[e]] < 0) {
            level[to[e]] = level[q[h]] + 1;
            q.push(to[e]);
          }
      this.level = level;
      if (level[t] < 0) return total;
      const it = new Int32Array(n);
      const path = [];
      let u = s;
      for (;;) {
        if (u === t) {
          let f = Infinity;
          for (const e of path) f = Math.min(f, cap[e]);
          for (const e of path) {
            cap[e] -= f;
            cap[e ^ 1] += f;
          }
          total += f;
          path.length = 0;
          u = s;
          continue;
        }
        const edges = g[u];
        let i = it[u];
        while (i < edges.length && !(cap[edges[i]] > 0 && level[to[edges[i]]] === level[u] + 1)) i++;
        it[u] = i;
        if (i < edges.length) {
          path.push(edges[i]);
          u = to[edges[i]];
        } else if (u === s) {
          break;
        } else {
          level[u] = -1;
          u = to[path.pop() ^ 1];
          it[u]++;
        }
      }
    }
  }
}

// cost[i][t] is for actor i and slot t (from 0); pairs[j] = [u, v, w], actors from 1.
function cheapestSchedule(cost, pairs) {
  const n = cost.length, k = cost[0].length;
  const net = new Net(2 + n * (k - 1));
  for (let i = 0; i < n; i++) {
    const first = 2 + i * (k - 1);
    net.add(0, first, cost[i][0]);
    for (let t = 1; t < k - 1; t++) net.add(first + t - 1, first + t, cost[i][t], 1e12);
    net.add(first + k - 2, 1, cost[i][k - 1]);
  }
  for (const [u, v, w] of pairs)
    for (let t = 0; t < k - 1; t++) net.add(2 + (u - 1) * (k - 1) + t, 2 + (v - 1) * (k - 1) + t, w, w);
  return net.flow(0, 1);
}

const [n, k, m] = data;
const cost = [];
for (let i = 0; i < n; i++) cost.push(data.slice(3 + i * k, 3 + (i + 1) * k));
const pairs = [];
for (let j = 0; j < m; j++) pairs.push(data.slice(3 + n * k + 3 * j, 6 + n * k + 3 * j));
console.log(cheapestSchedule(cost, pairs));
