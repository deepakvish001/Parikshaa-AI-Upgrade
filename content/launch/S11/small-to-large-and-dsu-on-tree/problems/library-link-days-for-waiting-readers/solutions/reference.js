const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// holding j: (hb[j], ht[j]); reader i: (rb[i], rt[i]); link of day d: (a[d-1], b[d-1]).
function servedDays(n, hb, ht, rb, rt, a, b) {
  const parent = [];
  let state = [];
  for (let v = 0; v <= n; v++) {
    parent.push(v);
    state.push(new Map());
  }
  const days = new Array(rb.length).fill(-1);
  const entry = (v, t) => {
    let e = state[v].get(t);
    if (!e) state[v].set(t, (e = { held: false, waiting: [] }));
    return e;
  };
  for (let j = 0; j < hb.length; j++) entry(hb[j], ht[j]).held = true;
  for (let i = 0; i < rb.length; i++) {
    const e = entry(rb[i], rt[i]);
    if (e.held) days[i] = 0;
    else e.waiting.push(i);
  }
  const root = (v) => {
    while (parent[v] !== v) v = parent[v] = parent[parent[v]];
    return v;
  };
  for (let day = 1; day <= a.length; day++) {
    let x = root(a[day - 1]);
    let y = root(b[day - 1]);
    if (x === y) continue;
    if (state[x].size < state[y].size) [x, y] = [y, x];
    parent[y] = x;
    for (const [t, small] of state[y]) {
      const big = state[x].get(t);
      if (!big) {
        state[x].set(t, small);
      } else if (big.held || small.held) {
        for (const i of big.waiting) days[i] = day;
        for (const i of small.waiting) days[i] = day;
        big.held = true;
        big.waiting = [];
      } else {
        if (big.waiting.length < small.waiting.length) [big.waiting, small.waiting] = [small.waiting, big.waiting];
        for (const i of small.waiting) big.waiting.push(i);
      }
    }
    state[y] = null;
  }
  return days;
}

const [n, h, r, m] = data;
const cut = (from, count) => {
  const x = [];
  const y = [];
  for (let i = 0; i < count; i++) {
    x.push(data[from + 2 * i]);
    y.push(data[from + 2 * i + 1]);
  }
  return [x, y];
};
const [hb, ht] = cut(4, h);
const [rb, rt] = cut(4 + 2 * h, r);
const [a, b] = cut(4 + 2 * h + 2 * r, m);
console.log(servedDays(n, hb, ht, rb, rt, a, b).join(" "));
