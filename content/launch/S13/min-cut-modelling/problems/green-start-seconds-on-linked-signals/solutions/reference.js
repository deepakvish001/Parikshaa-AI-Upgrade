const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

class Flow {
  constructor(n) {
    this.first = new Int32Array(n).fill(-1);
    this.next = [];
    this.to = [];
    this.cap = [];
  }
  half(u, v, c) {
    this.to.push(v);
    this.cap.push(c);
    this.next.push(this.first[u]);
    this.first[u] = this.to.length - 1;
  }
  add(u, v, c, back) {
    this.half(u, v, c);
    this.half(v, u, back);
  }
  run(s, t) {
    const { first, next, to, cap } = this;
    const level = new Int32Array(first.length);
    let total = 0;
    while (true) {
      level.fill(-1);
      level[s] = 0;
      const line = [s];
      for (let i = 0; i < line.length && level[t] < 0; i++) {
        const u = line[i];
        for (let e = first[u]; e !== -1; e = next[e]) {
          if (cap[e] > 0 && level[to[e]] < 0) {
            level[to[e]] = level[u] + 1;
            line.push(to[e]);
          }
        }
      }
      if (level[t] < 0) return total;
      const at = first.slice();
      const path = [];
      let u = s;
      while (true) {
        if (u === t) {
          let push = Infinity;
          for (const e of path) push = Math.min(push, cap[e]);
          total += push;
          let cut = 0;
          for (let i = path.length - 1; i >= 0; i--) {
            cap[path[i]] -= push;
            cap[path[i] ^ 1] += push;
            if (cap[path[i]] === 0) cut = i;
          }
          u = to[path[cut] ^ 1];
          path.length = cut;
          continue;
        }
        let e = at[u];
        while (e !== -1 && !(cap[e] > 0 && level[to[e]] === level[u] + 1)) e = next[e];
        at[u] = e;
        if (e !== -1) {
          path.push(e);
          u = to[e];
        } else if (path.length === 0) {
          break;
        } else {
          level[u] = -1;
          u = to[path.pop() ^ 1];
        }
      }
    }
  }
}

// cost[i][x] for i = 1..n, x = 0..K; each link is [i, j, d, w]. Return the smallest sum.
function cheapestTiming(n, K, cost, links) {
  const INF = 1e14;
  const s = 0, t = n * K + 1;
  // the node of "signal i turns green at second k or later"
  const node = (i, k) => (k <= 0 ? s : k > K ? t : (i - 1) * K + k);
  const flow = new Flow(n * K + 2);
  for (let i = 1; i <= n; i++) {
    for (let x = 0; x <= K; x++) {
      flow.add(node(i, x), node(i, x + 1), cost[i][x], x > 0 && x < K ? INF : 0);
    }
  }
  for (const [i, j, d, w] of links) {
    for (let y = d + 1; y <= K; y++) flow.add(node(j, y), node(i, y - d), w, 0);
  }
  return flow.run(s, t);
}

const [n, m, K] = data;
let at = 3;
const cost = [[]];
for (let i = 1; i <= n; i++, at += K + 1) cost.push(data.slice(at, at + K + 1));
const links = [];
for (let a = 0; a < m; a++, at += 4) links.push(data.slice(at, at + 4));
console.log(String(cheapestTiming(n, K, cost, links)));
