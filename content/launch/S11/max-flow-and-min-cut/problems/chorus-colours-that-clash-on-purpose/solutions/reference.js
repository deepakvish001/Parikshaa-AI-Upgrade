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
// white and red are r x c, across is r x (c - 1), down is (r - 1) x c. Return the best total.
function mostApplause(white, red, across, down) {
  const r = white.length;
  const c = white[0].length;
  const end = r * c + 1;
  const net = new Net(end + 1);
  let total = 0;
  for (let i = 0; i < r; i++)
    for (let j = 0; j < c; j++) {
      const node = i * c + j + 1;
      let w = white[i][j];
      let v = red[i][j];
      if ((i + j) % 2) [w, v] = [v, w];
      total += w + v;
      net.add(0, node, w);
      net.add(node, end, v);
      if (j + 1 < c) {
        total += across[i][j];
        net.add(node, node + 1, across[i][j], across[i][j]);
      }
      if (i + 1 < r) {
        total += down[i][j];
        net.add(node, node + c, down[i][j], down[i][j]);
      }
    }
  return total - net.run(0, end);
}

const [r, c] = data;
let at = 2;
const table = (rows, cols) => Array.from({ length: rows }, () => data.slice(at, (at += cols)));
const white = table(r, c);
const red = table(r, c);
const across = table(r, c - 1);
const down = table(r - 1, c);
console.log(String(mostApplause(white, red, across, down)));
