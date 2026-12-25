const s = require("fs").readFileSync(0, "utf8").trim();

function totalAirtime(s) {
  const n = s.length, cap = 2 * n + 2;
  const nx = new Int32Array(cap * 26), link = new Int32Array(cap), len = new Int32Array(cap);
  const root = new Int32Array(cap).fill(-1), size = new Int32Array(cap);
  const lc = new Int32Array(n).fill(-1), rc = new Int32Array(n).fill(-1), born = new Int32Array(n);
  const prio = new Uint32Array(n), buf = new Int32Array(n);
  let total = 1, last = 0, seed = 2463534242, filled = 0;
  link[0] = -1;
  for (let i = 0; i < n; i++) {
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    prio[i] = seed >>> 0;
    const c = s.charCodeAt(i) - 97, cur = total++;
    let p = last;
    len[cur] = i + 1;
    root[cur] = i;
    size[cur] = 1;
    while (p >= 0 && !nx[p * 26 + c]) { nx[p * 26 + c] = cur; p = link[p]; }
    if (p < 0) link[cur] = 0;
    else {
      const q = nx[p * 26 + c];
      if (len[q] === len[p] + 1) link[cur] = q;
      else {
        const clone = total++;
        nx.copyWithin(clone * 26, q * 26, q * 26 + 26);
        link[clone] = link[q];
        len[clone] = len[p] + 1;
        while (p >= 0 && nx[p * 26 + c] === q) { nx[p * 26 + c] = clone; p = link[p]; }
        link[q] = clone;
        link[cur] = clone;
      }
    }
    last = cur;
  }
  const part = (gap, low, high) => {
    const mid = Math.min(Math.max(gap, low), high);
    return (mid * (mid + 1) - low * (low + 1)) / 2 + gap * (high - mid);
  };
  // splits treap t into keys below x and keys above x
  const split = (t, x) => {
    if (t < 0) return [-1, -1];
    if (t < x) {
      const [a, b] = split(rc[t], x);
      rc[t] = a;
      return [t, b];
    }
    const [a, b] = split(lc[t], x);
    lc[t] = b;
    return [a, t];
  };
  const insert = (t, x) => {
    if (t < 0) return x;
    if (prio[x] > prio[t]) {
      [lc[x], rc[x]] = split(t, x);
      return x;
    }
    if (x < t) lc[t] = insert(lc[t], x);
    else rc[t] = insert(rc[t], x);
    return t;
  };
  const collect = (t) => {
    if (t < 0) return;
    collect(lc[t]);
    buf[filled++] = t;
    collect(rc[t]);
  };
  const bucket = new Int32Array(n + 2), order = new Int32Array(total);
  for (let v = 0; v < total; v++) bucket[len[v]]++;
  for (let i = 1; i < bucket.length; i++) bucket[i] += bucket[i - 1];
  for (let v = 0; v < total; v++) order[--bucket[len[v]]] = v;
  let sum = 0;
  for (let k = total - 1; k > 0; k--) {
    const v = order[k], p = link[v], high = len[p];
    sum += (len[v] * (len[v] + 1) - high * (high + 1)) / 2;
    let big = root[p], small = root[v];
    if (size[p] < size[v]) [big, small] = [small, big];
    filled = 0;
    collect(small);
    for (let j = 1; j < filled; j++) sum += part(buf[j] - buf[j - 1], high, born[buf[j - 1]]);
    for (let j = 0; j < filled; j++) {
      const x = buf[j];
      let left = -1, right = -1;
      for (let t = big; t >= 0;) {
        if (t < x) { left = t; t = rc[t]; }
        else { right = t; t = lc[t]; }
      }
      if (left >= 0) {
        if (right >= 0) sum += part(right - left, high, born[left]);
        born[left] = high;
      }
      if (right >= 0) born[x] = high;
      lc[x] = -1;
      rc[x] = -1;
      big = insert(big, x);
    }
    root[p] = big;
    size[p] += size[v];
  }
  filled = 0;
  collect(root[0]);
  for (let j = 1; j < filled; j++) sum += part(buf[j] - buf[j - 1], 0, born[buf[j - 1]]);
  return sum;
}

console.log(String(totalAirtime(s)));
