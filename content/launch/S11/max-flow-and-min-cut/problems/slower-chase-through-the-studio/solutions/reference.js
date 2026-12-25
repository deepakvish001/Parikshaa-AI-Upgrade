const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

class Net {
  constructor(size) {
    this.g = Array.from({ length: size }, () => []);
    this.to = [];
    this.cap = [];
  }
  add(u, v, c, back = 0) {
    this.g[u].push(this.to.length);
    this.to.push(v);
    this.cap.push(c);
    this.g[v].push(this.to.length);
    this.to.push(u);
    this.cap.push(back);
  }
  run(s, t) {
    const { g, to, cap } = this;
    let total = 0;
    for (;;) {
      const level = new Int32Array(g.length).fill(-1);
      level[s] = 0;
      const order = [s];
      for (let k = 0; k < order.length; k++) {
        const u = order[k];
        for (const e of g[u])
          if (cap[e] > 0 && level[to[e]] < 0) {
            level[to[e]] = level[u] + 1;
            order.push(to[e]);
          }
      }
      if (level[t] < 0) return total;
      const it = new Int32Array(g.length);
      const push = (u, most) => {
        if (u === t) return most;
        for (; it[u] < g[u].length; it[u]++) {
          const e = g[u][it[u]];
          const v = to[e];
          if (cap[e] > 0 && level[v] === level[u] + 1) {
            const got = push(v, Math.min(most, cap[e]));
            if (got > 0) {
              cap[e] -= got;
              cap[e ^ 1] += got;
              return got;
            }
          }
        }
        level[u] = -1;
        return 0;
      };
      for (let got = push(s, Infinity); got > 0; got = push(s, Infinity)) total += got;
    }
  }
}
// pay[i] is the cost of room i + 1; passages holds [u, v, t]. Return the cost or -1.
function cheapestBlock(n, pay, passages) {
  const roads = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, t] of passages) {
    roads[u].push([v, t]);
    roads[v].push([u, t]);
  }
  const dist = new Array(n + 1).fill(Infinity);
  const done = new Array(n + 1).fill(false);
  dist[1] = 0;
  for (;;) {
    let u = 0;
    for (let i = 1; i <= n; i++) if (!done[i] && dist[i] < Infinity && (!u || dist[i] < dist[u])) u = i;
    if (!u) break;
    done[u] = true;
    for (const [v, t] of roads[u]) if (dist[u] + t < dist[v]) dist[v] = dist[u] + t;
  }
  if (dist[n] === Infinity) return 0;
  const huge = 1e15;
  const net = new Net(2 * n + 2);
  for (let r = 1; r <= n; r++) net.add(2 * r, 2 * r + 1, r === 1 || r === n ? huge : pay[r - 1]);
  for (let u = 1; u <= n; u++)
    for (const [v, t] of roads[u])
      if (dist[u] < Infinity && dist[u] + t === dist[v]) {
        if (u === 1 && v === n) return -1;
        net.add(2 * u + 1, 2 * v, huge);
      }
  return net.run(2, 2 * n + 1);
}

const n = data[0];
const m = data[1];
const pay = data.slice(2, 2 + n);
const passages = [];
for (let i = 0; i < m; i++) passages.push(data.slice(2 + n + 3 * i, 5 + n + 3 * i));
console.log(String(cheapestBlock(n, pay, passages)));
