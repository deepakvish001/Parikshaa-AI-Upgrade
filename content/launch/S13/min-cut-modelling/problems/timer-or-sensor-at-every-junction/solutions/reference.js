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

// timer[1..n], sensor[1..n]; each road is [u, v, kind, w]. Return the smallest total.
function cheapestSignals(n, timer, sensor, roads) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, kind] of roads) {
    near[u].push([v, kind]);
    near[v].push([u, kind]);
  }
  const mark = new Array(n + 1).fill(-1);
  for (let start = 1; start <= n; start++) {
    if (mark[start] !== -1) continue;
    mark[start] = 0;
    const stack = [start];
    while (stack.length > 0) {
      const u = stack.pop();
      for (const [v, kind] of near[u]) {
        if (mark[v] === -1) {
          mark[v] = mark[u] ^ kind;
          stack.push(v);
        }
      }
    }
  }
  const flow = new Flow(n + 2);
  const s = 0, t = n + 1;
  for (let i = 1; i <= n; i++) {
    flow.add(s, i, mark[i] ? timer[i] : sensor[i], 0);
    flow.add(i, t, mark[i] ? sensor[i] : timer[i], 0);
  }
  for (const [u, v, , w] of roads) flow.add(u, v, w, w);
  return flow.run(s, t);
}

const n = data[0], m = data[1];
const timer = [0, ...data.slice(2, 2 + n)];
const sensor = [0, ...data.slice(2 + n, 2 + 2 * n)];
const roads = [];
for (let i = 0, p = 2 + 2 * n; i < m; i++, p += 4) roads.push(data.slice(p, p + 4));
console.log(String(cheapestSignals(n, timer, sensor, roads)));
