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

// passages[i] = [u, v, c]. Return the earliest minute, or -1.
function minutesToStage(n, k, passages) {
  const limit = n + k;
  const net = new Net(2 + n * (limit + 1));
  net.add(0, 2, k);
  let sent = 0;
  for (let t = 1; t <= limit; t++) {
    const base = 2 + t * n;
    for (let r = 0; r < n; r++) net.add(base - n + r, base + r, k);
    for (const [u, v, c] of passages) net.add(base - n + u - 1, base + v - 1, c);
    net.add(base + n - 1, 1, k);
    sent += net.flow(0, 1);
    if (sent === k) return t;
  }
  return -1;
}

const [n, m, k] = data;
const passages = [];
for (let i = 0; i < m; i++) passages.push(data.slice(3 + 3 * i, 6 + 3 * i));
console.log(minutesToStage(n, k, passages));
