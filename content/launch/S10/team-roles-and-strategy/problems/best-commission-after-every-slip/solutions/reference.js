const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// slip i says: d[i] is the last usable slot, p[i] the commission. Return the n best totals.
function bestAfterEach(d, p) {
  const n = d.length;
  const due = d.map((x) => Math.min(x, n));
  const upto = new Int32Array(n + 1), next = new Int32Array(n + 1), place = new Int32Array(n);
  for (const x of due) upto[x]++;
  for (let x = 1; x <= n; x++) {
    next[x] = upto[x - 1];
    upto[x] += upto[x - 1];
  }
  for (let i = 0; i < n; i++) place[i] = next[due[i]]++;
  let size = 1;
  while (size < n) size *= 2;
  const none = Infinity;
  const low = new Int32Array(2 * size).fill(1000000000), lazy = new Int32Array(2 * size);
  const cheap = new Float64Array(2 * size).fill(none);
  for (let x = 1; x <= n; x++) low[size + x - 1] = x;
  for (let v = size - 1; v > 0; v--) low[v] = Math.min(low[2 * v], low[2 * v + 1]);
  const shift = (x, delta) => {
    let v = size + x - 1;
    low[v] += delta;
    lazy[v] += delta;
    while (v > 1) {
      if (!(v & 1)) {
        low[v + 1] += delta;
        lazy[v + 1] += delta;
      }
      v >>= 1;
      low[v] = Math.min(low[2 * v], low[2 * v + 1]) + lazy[v];
    }
  };
  const put = (k, key) => {
    let v = size + k;
    cheap[v] = key;
    for (v >>= 1; v > 0; v >>= 1) cheap[v] = Math.min(cheap[2 * v], cheap[2 * v + 1]);
  };
  let total = 0;
  const answers = [];
  for (let i = 0; i < n; i++) {
    total += p[i];
    put(place[i], p[i] * 100000 + i);
    shift(due[i], -1);
    if (low[1] < 0) {
      let v = 1, want = 0;
      while (v < size) {
        want -= lazy[v];
        v *= 2;
        if (low[v] >= want) v++;
      }
      let best = none;
      for (let l = size, r = size + upto[v - size + 1]; l < r; l >>= 1, r >>= 1) {
        if (l & 1) best = Math.min(best, cheap[l++]);
        if (r & 1) best = Math.min(best, cheap[--r]);
      }
      const out = best % 100000;
      total -= p[out];
      put(place[out], none);
      shift(due[out], 1);
    }
    answers.push(total);
  }
  return answers;
}

const n = data[0];
const d = [], p = [];
for (let i = 0; i < n; i++) {
  d.push(data[1 + 2 * i]);
  p.push(data[2 + 2 * i]);
}
console.log(bestAfterEach(d, p).join("\n"));
