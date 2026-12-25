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

// lines: [w, stops], stops are 0..n-1 in riding order. Return the array of counts.
function countCheapPairs(n, lines, budgets) {
  const flow = new Flow(n);
  for (const [w, stops] of lines) {
    stops.forEach((a, i) => flow.add(a, stops[(i + 1) % stops.length], w, 0));
  }
  const fresh = flow.cap;
  const boss = new Int32Array(n);
  const price = new Array(n).fill(0);
  for (let a = 1; a < n; a++) {
    flow.cap = fresh.slice();
    price[a] = flow.run(a, boss[a]);
    const side = new Uint8Array(n);
    side[a] = 1;
    const todo = [a];
    while (todo.length) {
      for (let e = flow.first[todo.pop()]; e !== -1; e = flow.next[e]) {
        if (flow.cap[e] > 0 && !side[flow.to[e]]) {
          side[flow.to[e]] = 1;
          todo.push(flow.to[e]);
        }
      }
    }
    for (let b = a + 1; b < n; b++) if (side[b] && boss[b] === boss[a]) boss[b] = a;
  }
  // join the tree edges from the dearest to the cheapest
  const order = [];
  for (let i = 1; i < n; i++) order.push(i);
  order.sort((x, y) => price[y] - price[x]);
  const group = Array.from({ length: n }, (_, i) => i);
  const size = new Array(n).fill(1);
  const root = (x) => {
    while (group[x] !== x) x = group[x];
    return x;
  };
  const steps = [];
  for (const a of order) {
    let x = root(a);
    let y = root(boss[a]);
    if (size[x] < size[y]) [x, y] = [y, x];
    steps.push([price[a], 2 * size[x] * size[y]]);
    group[y] = x;
    size[x] += size[y];
  }
  steps.reverse();
  const upto = [0];
  for (const [, pairs] of steps) upto.push(upto[upto.length - 1] + pairs);
  return budgets.map((x) => {
    let low = 0;
    let high = steps.length;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (steps[mid][0] <= x) low = mid + 1;
      else high = mid;
    }
    return upto[low];
  });
}

const [n, m, q] = data;
let at = 3;
const lines = [];
for (let i = 0; i < m; i++) {
  const k = data[at + 1];
  lines.push([data[at], data.slice(at + 2, at + 2 + k).map((x) => x - 1)]);
  at += 2 + k;
}
console.log(countCheapPairs(n, lines, data.slice(at, at + q)).join(" "));
