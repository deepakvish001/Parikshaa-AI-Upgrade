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

// gain[1..n], km[1..n]; rules: array of [u, v]. Return the array of answers.
function bestTotals(n, gain, km, rules, grants) {
  const INF = 1e15;
  const s = 0;
  const t = n + 1;
  const flow = new Flow(n + 2);
  for (let i = 1; i <= n; i++) {
    flow.add(s, i, 0, 0);
    flow.add(i, t, 0, 0);
  }
  for (const [u, v] of rules) flow.add(u, v, INF, 0);
  const empty = flow.cap.slice();
  const plan = (x) => {
    const cap = (flow.cap = empty.slice());
    for (let i = 1; i <= n; i++) {
      const worth = gain[i] + km[i] * x;
      if (worth > 0) cap[4 * i - 4] = worth;
      else cap[4 * i - 2] = -worth;
    }
    flow.run(s, t);
    const built = [s];
    const seen = new Array(n + 2).fill(false);
    seen[s] = true;
    let money = 0;
    let length = 0;
    for (const u of built) {
      money += gain[u];
      length += km[u];
      for (let e = flow.first[u]; e !== -1; e = flow.next[e]) {
        if (cap[e] > 0 && !seen[flow.to[e]]) {
          seen[flow.to[e]] = true;
          built.push(flow.to[e]);
        }
      }
    }
    return [money, length];
  };
  const at = (a, x) => a[0] + a[1] * x;
  const low = grants.reduce((a, b) => Math.min(a, b));
  const high = grants.reduce((a, b) => Math.max(a, b));
  const last = plan(high);
  const todo = [[low, plan(low), high, last]];
  const pieces = [];
  while (todo.length > 0) {
    const [lo, a, hi, b] = todo.pop();
    if (at(a, hi) === at(b, hi)) {
      pieces.push([lo, a]);
      continue;
    }
    if (at(a, lo) === at(b, lo)) {
      pieces.push([lo, b]);
      continue;
    }
    let x = Math.floor((a[0] - b[0]) / (b[1] - a[1]));
    if (x > lo) {
      const c = plan(x);
      if (at(c, x) > at(a, x)) {
        todo.push([x, c, hi, b], [lo, a, x, c]);
        continue;
      }
    }
    pieces.push([lo, a]);
    x++;
    if (x < hi) {
      const c = plan(x);
      if (at(c, x) > at(b, x)) {
        todo.push([x, c, hi, b]);
        continue;
      }
    }
    pieces.push([x, b]);
  }
  pieces.push([high, last]);
  return grants.map((x) => {
    let l = 0;
    let r = pieces.length - 1;
    while (l < r) {
      const mid = (l + r + 1) >> 1;
      if (pieces[mid][0] <= x) l = mid;
      else r = mid - 1;
    }
    return at(pieces[l][1], x);
  });
}

const [n, m, q] = data;
const gain = [0, ...data.slice(3, 3 + n), 0];
const km = [0, ...data.slice(3 + n, 3 + 2 * n), 0];
const rules = [];
for (let i = 0; i < m; i++) rules.push(data.slice(3 + 2 * n + 2 * i, 5 + 2 * n + 2 * i));
console.log(bestTotals(n, gain, km, rules, data.slice(3 + 2 * n + 2 * m, 3 + 2 * n + 2 * m + q)).join(" "));
