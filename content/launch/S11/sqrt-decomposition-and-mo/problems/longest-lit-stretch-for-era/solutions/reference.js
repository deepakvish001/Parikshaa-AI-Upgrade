const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// eras[i] = [x, y]. Return one length for each.
function longestStretches(year, eras) {
  const n = year.length, q = eras.length;
  const byYear = new Float64Array(n);
  for (let i = 0; i < n; i++) byYear[i] = year[i] * 100000 + i + 1;
  byYear.sort();
  const pos = new Int32Array(n), values = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    values[i] = Math.floor(byYear[i] / 100000);
    pos[i] = byYear[i] % 100000;
  }
  const below = (v) => {
    let lo = 0, hi = n;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (values[mid] < v) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  const S = Math.floor(n / (Math.floor(Math.sqrt(q)) + 1)) + 1;
  const len = new Int32Array(n + 2);
  const savedAt = new Int32Array(3 * S + 3), savedValue = new Int32Array(3 * S + 3);
  let saved = 0, best = 0, keeping = false;
  const write = (at, v) => {
    if (keeping) {
      savedAt[saved] = at;
      savedValue[saved++] = len[at];
    }
    len[at] = v;
  };
  const light = (p) => {
    const a = len[p - 1], b = len[p + 1], all = a + b + 1;
    write(p, all);
    write(p - a, all);
    write(p + b, all);
    if (all > best) best = all;
  };
  const out = new Array(q).fill(0);
  const asks = [];
  for (let i = 0; i < q; i++) {
    const l = below(eras[i][0]), r = below(eras[i][1] + 1);
    if (l < r) asks.push([Math.floor(l / S), r, l, i]);
  }
  asks.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  let block = -1, right = 0, edge = 0;
  for (const [b, r, l, id] of asks) {
    if (b !== block) {
      block = b;
      edge = (b + 1) * S;
      right = edge;
      len.fill(0);
      best = 0;
    }
    while (right < r) light(pos[right++]);
    const before = best;
    keeping = true;
    for (let i = l; i < Math.min(r, edge); i++) light(pos[i]);
    out[id] = best;
    while (saved > 0) {
      saved--;
      len[savedAt[saved]] = savedValue[saved];
    }
    keeping = false;
    best = before;
  }
  return out;
}

const n = data[0], q = data[1];
const year = data.slice(2, 2 + n);
const eras = [];
for (let i = 0, at = 2 + n; i < q; i++, at += 2) eras.push([data[at], data[at + 1]]);
console.log(longestStretches(year, eras).join("\n"));
