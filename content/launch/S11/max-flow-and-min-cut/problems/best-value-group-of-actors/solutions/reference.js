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
// fee[i] belongs to actor i + 1; pairs holds [u, v, w]. Return [p, q, actors].
function bestGroup(n, fee, pairs) {
  const deg = new Array(n + 1).fill(0);
  let p = 0;
  let q = fee.reduce((a, b) => a + b, 0);
  for (const [u, v, w] of pairs) {
    deg[u] += w;
    deg[v] += w;
    p += w;
  }
  for (;;) {
    const net = new Net(n + 2);
    let gain = 0;
    for (let v = 1; v <= n; v++) {
      const score = q * deg[v] - 2 * p * fee[v - 1];
      if (score > 0) {
        net.add(0, v, score);
        gain += score;
      } else net.add(v, n + 1, -score);
    }
    for (const [u, v, w] of pairs) net.add(u, v, q * w, q * w);
    gain -= net.run(0, n + 1);
    const search = (start, back) => {
      const seen = new Set([start]);
      const order = [start];
      for (let k = 0; k < order.length; k++)
        for (const e of net.g[order[k]])
          if (net.cap[back ? e ^ 1 : e] > 0 && !seen.has(net.to[e])) {
            seen.add(net.to[e]);
            order.push(net.to[e]);
          }
      return seen;
    };
    if (gain === 0) {
      const reach = search(n + 1, true);
      const group = [];
      for (let v = 1; v <= n; v++) if (!reach.has(v)) group.push(v);
      let a = p;
      let b = q;
      while (b) [a, b] = [b, a % b];
      return [p / a, q / a, group];
    }
    const side = search(0, false);
    p = 0;
    q = 0;
    for (const [u, v, w] of pairs) if (side.has(u) && side.has(v)) p += w;
    for (let v = 1; v <= n; v++) if (side.has(v)) q += fee[v - 1];
  }
}

const [n, m] = data;
const fee = data.slice(2, 2 + n);
const pairs = [];
for (let i = 0; i < m; i++) pairs.push(data.slice(2 + n + 3 * i, 5 + n + 3 * i));
const [p, q, group] = bestGroup(n, fee, pairs);
console.log(`${p} ${q}\n${group.length}\n${group.join(" ")}`);
