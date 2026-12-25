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

// roads: array of [u, v, c, p]. Return the smallest total.
function cheapestNight(n, k, roads) {
  const flow = new Flow(n + 1);
  for (const [u, v, c] of roads) flow.add(u, v, c, 0);
  const marks = [...new Set([0, ...roads.map((r) => r[3])])].sort((a, b) => b - a);
  let last = marks[0];
  let sent = 0;
  let best = Infinity;
  for (const x of marks) {
    roads.forEach((r, i) => {
      if (r[3] > x) flow.cap[2 * i] += last - x;
    });
    last = x;
    sent += flow.run(1, n);
    best = Math.min(best, k * x + sent);
  }
  return best;
}

const [n, m, k] = data;
const roads = [];
for (let i = 0; i < m; i++) roads.push(data.slice(3 + 4 * i, 7 + 4 * i));
console.log(cheapestNight(n, k, roads));
