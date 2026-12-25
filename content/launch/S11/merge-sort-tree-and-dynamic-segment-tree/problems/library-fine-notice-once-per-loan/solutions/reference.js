const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// events[k] is [1, l, r, d] or [2, i, d]. Return the count of every event of type 1.
function overdueNotices(n, days, events) {
  let size = 1;
  while (size < n) size *= 2;
  const low = new Array(2 * size).fill(Infinity);
  const lazy = new Array(2 * size).fill(0);
  for (let i = 0; i < n; i++) low[size + i] = days[i];
  for (let v = size - 1; v > 0; v--) low[v] = Math.min(low[2 * v], low[2 * v + 1]);
  const push = (v) => {
    if (!lazy[v]) return;
    for (let c = 2 * v; c <= 2 * v + 1; c++) {
      low[c] -= lazy[v];
      lazy[c] += lazy[v];
    }
    lazy[v] = 0;
  };
  const sweep = (v) => {
    if (low[v] > 0) return 0;
    if (v >= size) {
      low[v] = Infinity;
      return 1;
    }
    push(v);
    const found = sweep(2 * v) + sweep(2 * v + 1);
    low[v] = Math.min(low[2 * v], low[2 * v + 1]);
    return found;
  };
  const take = (v, lo, hi, l, r, d) => {
    if (r < lo || hi < l) return 0;
    if (l <= lo && hi <= r) {
      low[v] -= d;
      lazy[v] += d;
      return sweep(v);
    }
    push(v);
    const mid = (lo + hi) >> 1;
    const found = take(2 * v, lo, mid, l, r, d) + take(2 * v + 1, mid + 1, hi, l, r, d);
    low[v] = Math.min(low[2 * v], low[2 * v + 1]);
    return found;
  };
  const out = [];
  for (const e of events) {
    if (e[0] === 1) out.push(take(1, 1, size, e[1], e[2], e[3]));
    else {
      let v = size + e[1] - 1;
      for (let step = size; step > 1; step >>= 1) push(Math.floor(v / step));
      low[v] = e[2];
      for (v >>= 1; v > 0; v >>= 1) low[v] = Math.min(low[2 * v], low[2 * v + 1]);
    }
  }
  return out;
}

let at = 0;
const n = data[at++], q = data[at++];
const days = data.slice(at, at + n);
at += n;
const events = [];
for (let k = 0; k < q; k++) {
  const len = data[at] === 1 ? 4 : 3;
  events.push(data.slice(at, at + len));
  at += len;
}
console.log(overdueNotices(n, days, events).join("\n"));
