const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function build(s) {
  const n = s.length;
  let m = 256;
  for (const x of s) if (x >= m) m = x + 1;
  const sa = new Int32Array(n), rk = Int32Array.from(s), lcp = new Int32Array(n), tmp = new Int32Array(n);
  const c = new Int32Array(Math.max(n, m));
  for (let i = 0; i < n; i++) c[rk[i]]++;
  for (let i = 1; i < m; i++) c[i] += c[i - 1];
  for (let i = n - 1; i >= 0; i--) sa[--c[rk[i]]] = i;
  for (let k = 1; ; k *= 2) {
    let p = 0;
    for (let i = Math.max(0, n - k); i < n; i++) tmp[p++] = i;
    for (let i = 0; i < n; i++) if (sa[i] >= k) tmp[p++] = sa[i] - k;
    c.fill(0);
    for (let i = 0; i < n; i++) c[rk[i]]++;
    for (let i = 1; i < m; i++) c[i] += c[i - 1];
    for (let i = n - 1; i >= 0; i--) sa[--c[rk[tmp[i]]]] = tmp[i];
    tmp.set(rk);
    rk[sa[0]] = 0;
    p = 0;
    for (let i = 1; i < n; i++) {
      const a = sa[i - 1], b = sa[i];
      if (tmp[a] !== tmp[b] || (a + k < n ? tmp[a + k] : -1) !== (b + k < n ? tmp[b + k] : -1)) p++;
      rk[b] = p;
    }
    m = p + 1;
    if (m === n) break;
  }
  for (let i = 0, h = 0; i < n; i++) {
    if (rk[i] === 0) { h = 0; continue; }
    const j = sa[rk[i] - 1];
    while (i + h < n && j + h < n && s[i + h] === s[j + h]) h++;
    lcp[rk[i]] = h;
    if (h) h--;
  }
  return [sa, rk, lcp];
}

function countPhrases(logs) {
  const m = logs.length, text = [], owner = [], left = [];
  for (let i = 0; i < m; i++) {
    const len = logs[i].length;
    for (let j = 0; j <= len; j++) {
      text.push(j < len ? logs[i].charCodeAt(j) : 123);
      owner.push(i);
      left.push(len - j);
    }
  }
  const [sa, , lcp] = build(text);
  const letters = text.length - m;
  let size = 1;
  while (size < m) size *= 2;
  const seen = new Int32Array(2 * size).fill(-1);
  let total = 0;
  const st = [[0, 0, m, -1]];
  for (let p = 1; p <= letters; p++) {
    const last = owner[sa[p - 1]];
    seen[last + size] = p - 1;
    for (let node = (last + size) >> 1; node; node >>= 1) seen[node] = Math.min(seen[2 * node], seen[2 * node + 1]);
    let common = 0;
    if (p < letters) common = Math.min(lcp[p], left[sa[p - 1]], left[sa[p]]);
    let start = p - 1, lo = last, hi = last;
    while (st[st.length - 1][0] > common) {
      const [depth, begin, a, b] = st.pop();
      start = begin;
      lo = Math.min(lo, a);
      hi = Math.max(hi, b);
      if (hi > lo) {
        let best = letters;
        for (let l = lo + size, r = hi + size + 1; l < r; l >>= 1, r >>= 1) {
          if (l & 1) best = Math.min(best, seen[l++]);
          if (r & 1) best = Math.min(best, seen[--r]);
        }
        if (best >= start) total += depth - Math.max(common, st[st.length - 1][0]);
      }
    }
    const top = st[st.length - 1];
    if (top[0] < common) st.push([common, start, lo, hi]);
    else {
      top[2] = Math.min(top[2], lo);
      top[3] = Math.max(top[3], hi);
    }
  }
  return total;
}

console.log(countPhrases(data.slice(1)));
