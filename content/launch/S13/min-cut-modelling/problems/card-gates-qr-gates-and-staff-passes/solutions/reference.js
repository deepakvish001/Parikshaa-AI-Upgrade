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

// card[1..n], qr[1..n]; each company is { p, q, r, stops }. Return the smallest sum.
function cheapestGates(n, card, qr, companies) {
  const m = companies.length;
  const flow = new Flow(n + 2 * m + 2);
  const s = 0, t = n + 2 * m + 1;
  for (let i = 1; i <= n; i++) {
    flow.add(s, i, qr[i], 0);
    flow.add(i, t, card[i], 0);
  }
  let first = n + 1;
  for (const { p, q, r, stops } of companies) {
    const second = first + 1;
    flow.add(second, first, r, 0);
    for (const i of stops) {
      flow.add(first, i, p, 0);
      flow.add(i, second, q, 0);
    }
    first += 2;
  }
  return flow.run(s, t);
}

const n = data[0], m = data[1];
const card = [0, ...data.slice(2, 2 + n)];
const qr = [0, ...data.slice(2 + n, 2 + 2 * n)];
const companies = [];
for (let j = 0, at = 2 + 2 * n; j < m; j++) {
  const [p, q, r, k] = data.slice(at, at + 4);
  companies.push({ p, q, r, stops: data.slice(at + 4, at + 4 + k) });
  at += 4 + k;
}
console.log(String(cheapestGates(n, card, qr, companies)));
