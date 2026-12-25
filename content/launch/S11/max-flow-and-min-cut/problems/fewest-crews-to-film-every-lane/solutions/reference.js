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
// lanes holds [u, v, lo, hi] with u < v. Return the fewest crews, or -1.
function fewestCrews(n, lanes) {
  const source = 0;
  const sink = n + 1;
  const net = new Net(n + 2);
  const owe = new Array(n + 2).fill(0);
  for (const [u, v, lo, hi] of lanes) {
    owe[u] -= lo;
    owe[v] += lo;
    net.add(u, v, hi - lo);
  }
  let need = 0;
  for (let s = 1; s <= n; s++) {
    if (owe[s] > 0) {
      net.add(source, s, owe[s]);
      need += owe[s];
    } else if (owe[s] < 0) net.add(s, sink, -owe[s]);
  }
  const back = net.to.length;
  net.add(n, 1, 1e12);
  if (net.run(source, sink) < need) return -1;
  const first = net.cap[back + 1];
  net.cap[back] = net.cap[back + 1] = 0;
  return first - net.run(n, 1);
}

const [n, m] = data;
const lanes = [];
for (let i = 0; i < m; i++) lanes.push(data.slice(2 + 4 * i, 6 + 4 * i));
console.log(String(fewestCrews(n, lanes)));
