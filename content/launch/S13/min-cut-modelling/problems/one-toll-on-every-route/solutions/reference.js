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

// each road is [u, v, c], one-way from u to v. Return the smallest cost or -1.
function cheapestTolls(n, roads) {
  const INF = 1e15;
  const visited = (start, from) => {
    const seen = new Array(n + 1).fill(false);
    seen[start] = true;
    let changed = true;
    while (changed) {
      changed = false;
      for (const r of roads) {
        if (seen[r[from]] && !seen[r[1 - from]]) {
          seen[r[1 - from]] = true;
          changed = true;
        }
      }
    }
    return seen;
  };
  const fromExit = visited(1, 0), toMarket = visited(n, 1);
  const flow = new Flow(n + 1);
  for (const [u, v, c] of roads) {
    if (fromExit[u] && toMarket[v]) flow.add(u, v, c, INF);
  }
  const answer = flow.run(1, n);
  return answer < INF ? answer : -1;
}

const n = data[0], m = data[1];
const roads = [];
for (let i = 0; i < m; i++) roads.push(data.slice(2 + 3 * i, 5 + 3 * i));
console.log(String(cheapestTolls(n, roads)));
