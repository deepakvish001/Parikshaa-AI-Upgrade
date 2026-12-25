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

// cost[i] = [a, b]; busy: [u, v, p]; rules: [u, v, q]; junctions are 0..n-1. Return the smallest total.
function cheapestDuty(cost, busy, rules) {
  const n = cost.length;
  const s = 2 * n;
  const t = 2 * n + 1;
  const flow = new Flow(2 * n + 2);
  // node i on the side of s: one team; node n + i on the side of t: one team
  cost.forEach(([first, second], i) => {
    flow.add(i, t, first, 0);
    flow.add(s, n + i, first, 0);
    flow.add(i, n + i, second - first, 0);
  });
  for (const [u, v, p] of busy) {
    flow.add(n + v, u, p, 0);
    flow.add(n + u, v, p, 0);
  }
  for (const [u, v, q] of rules) {
    flow.add(v, u, q, 0);
    flow.add(n + u, n + v, q, 0);
  }
  return flow.run(s, t);
}

const [n, m, r] = data;
const cost = [];
for (let i = 0; i < n; i++) cost.push([data[3 + 2 * i], data[4 + 2 * i]]);
const lines = [];
for (let i = 0; i < m + r; i++) {
  const at = 3 + 2 * n + 3 * i;
  lines.push([data[at] - 1, data[at + 1] - 1, data[at + 2]]);
}
console.log(cheapestDuty(cost, lines.slice(0, m), lines.slice(m)));
