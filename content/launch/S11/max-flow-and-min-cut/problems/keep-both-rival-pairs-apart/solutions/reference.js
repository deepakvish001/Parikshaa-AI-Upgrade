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
// doors holds [u, v, c]. Return the smallest total cost.
function cheapestSeparation(n, doors, a, b, x, y) {
  const huge = 1e15;
  let best = Infinity;
  for (const [near, far] of [[x, y], [y, x]]) {
    const net = new Net(n + 2);
    for (const [u, v, c] of doors) net.add(u, v, c, c);
    net.add(0, a, huge);
    net.add(0, near, huge);
    net.add(b, n + 1, huge);
    net.add(far, n + 1, huge);
    best = Math.min(best, net.run(0, n + 1));
  }
  return best;
}

const [n, m, a, b, x, y] = data;
const doors = [];
for (let i = 0; i < m; i++) doors.push(data.slice(6 + 3 * i, 9 + 3 * i));
console.log(String(cheapestSeparation(n, doors, a, b, x, y)));
