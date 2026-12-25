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

// height[1..n], -1 is free; each ramp is [u, v, up, down]. Return the smallest total.
function cheapestDecks(n, height, ramps) {
  const INF = 1e12;
  const built = [...new Set(height.slice(1).filter((x) => x !== -1))].sort((a, b) => a - b);
  const s = 0, t = n + 1;
  let total = 0;
  for (let g = 1; g < built.length; g++) {
    const low = built[g - 1], high = built[g];
    const flow = new Flow(n + 2);
    for (let i = 1; i <= n; i++) {
      if (height[i] >= high) flow.add(s, i, INF, 0);
      else if (height[i] !== -1) flow.add(i, t, INF, 0);
    }
    for (const [u, v, up, down] of ramps) flow.add(v, u, up, down);
    total += (high - low) * flow.run(s, t);
  }
  return total;
}

const n = data[0], m = data[1];
const height = [-1, ...data.slice(2, 2 + n)];
const ramps = [];
for (let i = 0, p = 2 + n; i < m; i++, p += 4) ramps.push(data.slice(p, p + 4));
console.log(String(cheapestDecks(n, height, ramps)));
