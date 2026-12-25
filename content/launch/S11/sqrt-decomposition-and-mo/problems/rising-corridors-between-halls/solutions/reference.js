const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const V = 10001;
const S = 100;

// value[v] is the coin of hall v (value[0] is unused). Corridor i goes from[i] -> to[i]; change j is (x[j], w[j]).
function risingCounts(start, from, to, x, w) {
  const value = start.slice();
  const n = value.length - 1, m = from.length;
  const ahead = [], behind = [], told = [];
  for (let v = 0; v <= n; v++) {
    ahead.push([]);
    behind.push([]);
    told.push([]);
  }
  for (let i = 0; i < m; i++) {
    ahead[from[i]].push(to[i]);
    behind[to[i]].push(from[i]);
  }
  const put = (t, v, by) => {
    t.one[v] += by;
    t.block[(v / S) | 0] += by;
  };
  const above = (t, at) => {
    const cut = (at / S) | 0;
    let s = 0;
    for (let b = cut + 1; b <= ((V - 1) / S | 0); b++) s += t.block[b];
    for (let v = at + 1; v < Math.min(V, (cut + 1) * S); v++) s += t.one[v];
    return s;
  };
  const below = (t, at) => {
    const cut = (at / S) | 0;
    let s = 0;
    for (let b = 0; b < cut; b++) s += t.block[b];
    for (let v = cut * S; v < at; v++) s += t.one[v];
    return s;
  };
  const limit = 2 * Math.floor(Math.sqrt(m)) + 1;
  const tables = new Array(n + 1).fill(null);
  const make = (others, h) => {
    const t = { one: new Int32Array(V), block: new Int32Array(((V / S) | 0) + 1) };
    for (const u of others) {
      put(t, value[u], 1);
      const last = told[u][told[u].length - 1];
      if (last && last[0] === t) last[1]++;
      else told[u].push([t, 1]);
    }
    return t;
  };
  for (let h = 1; h <= n; h++) {
    if (ahead[h].length + behind[h].length > limit) tables[h] = [make(ahead[h], h), make(behind[h], h)];
  }
  let rising = 0;
  for (let i = 0; i < m; i++) if (value[to[i]] > value[from[i]]) rising++;
  const answers = new Array(x.length);
  for (let j = 0; j < x.length; j++) {
    const v = x[j], now = w[j], old = value[v];
    if (tables[v]) {
      const [out, into] = tables[v];
      rising += above(out, now) + below(into, now) - above(out, old) - below(into, old);
    } else {
      for (const u of ahead[v]) rising += (value[u] > now) - (value[u] > old);
      for (const u of behind[v]) rising += (value[u] < now) - (value[u] < old);
    }
    value[v] = now;
    for (const [t, c] of told[v]) {
      put(t, old, -c);
      put(t, now, c);
    }
    answers[j] = rising;
  }
  return answers;
}

const n = data[0], m = data[1], q = data[2];
let at = 3;
const value = [0];
for (let i = 0; i < n; i++) value.push(data[at++]);
const from = [], to = [], x = [], w = [];
for (let i = 0; i < m; i++, at += 2) {
  from.push(data[at]);
  to.push(data[at + 1]);
}
for (let i = 0; i < q; i++, at += 2) {
  x.push(data[at]);
  w.push(data[at + 1]);
}
console.log(risingCounts(value, from, to, x, w).join("\n"));
