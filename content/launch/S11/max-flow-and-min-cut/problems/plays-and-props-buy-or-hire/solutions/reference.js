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

// needs[t] = [play, prop, hire], numbered from 1. Return the largest profit.
function bestProfit(fee, price, needs) {
  const n = fee.length, m = price.length, sink = n + m + 1;
  const net = new Net(n + m + 2);
  fee.forEach((f, i) => net.add(0, 1 + i, f));
  price.forEach((p, j) => net.add(1 + n + j, sink, p));
  for (const [i, j, h] of needs) net.add(i, n + j, h);
  return fee.reduce((a, b) => a + b, 0) - net.flow(0, sink);
}

const [n, m, k] = data;
const fee = data.slice(3, 3 + n);
const price = data.slice(3 + n, 3 + n + m);
const needs = [];
for (let t = 0; t < k; t++) needs.push(data.slice(3 + n + m + 3 * t, 6 + n + m + 3 * t));
console.log(bestProfit(fee, price, needs));
