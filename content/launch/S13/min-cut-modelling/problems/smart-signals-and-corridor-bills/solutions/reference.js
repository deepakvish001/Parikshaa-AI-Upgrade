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

// timer[1..n], smart[1..n]; corridors: array of [signals, price]. Return the smallest total.
function cheapestSetup(n, timer, smart, corridors) {
  const own = smart.slice();
  let base = 0;
  const bends = [];
  for (const [signals, price] of corridors) {
    const z = signals.length;
    base += price[0];
    for (const v of signals) own[v] += price[z] - price[z - 1];
    for (let j = 1; j < z; j++) {
      const w = 2 * price[j] - price[j - 1] - price[j + 1];
      if (w > 0) bends.push([signals, j, w]);
    }
  }
  const s = 0;
  const t = n + 1;
  const flow = new Flow(n + 2 + bends.length);
  for (let v = 1; v <= n; v++) {
    const low = Math.min(timer[v], own[v]);
    base += low;
    if (timer[v] > low) flow.add(s, v, timer[v] - low, 0);
    else if (own[v] > low) flow.add(v, t, own[v] - low, 0);
  }
  bends.forEach(([signals, j, w], i) => {
    const helper = n + 2 + i;
    flow.add(helper, t, w * j, 0);
    for (const v of signals) flow.add(v, helper, w, 0);
  });
  return base + flow.run(s, t);
}

const [n, q] = data;
const timer = [0, ...data.slice(2, 2 + n)];
const smart = [0, ...data.slice(2 + n, 2 + 2 * n)];
let at = 2 + 2 * n;
const corridors = [];
for (let i = 0; i < q; i++) {
  const z = data[at];
  corridors.push([data.slice(at + 1, at + 1 + z), data.slice(at + 1 + z, at + 2 + 2 * z)]);
  at += 2 + 2 * z;
}
console.log(cheapestSetup(n, timer, smart, corridors));
