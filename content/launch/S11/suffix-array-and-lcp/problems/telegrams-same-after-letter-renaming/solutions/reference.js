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

function countShapes(s) {
  const n = s.length;
  const back = new Array(n).fill(0);
  const last = new Map();
  for (let i = 0; i < n; i++) {
    if (last.has(s[i])) back[i] = i - last.get(s[i]);
    last.set(s[i], i);
  }
  const [, rk, lcp] = build(back);
  const table = [lcp];
  for (let half = 1; 2 * half <= n; half *= 2) {
    const prev = table[table.length - 1];
    const row = new Int32Array(prev.length - half);
    for (let i = 0; i < row.length; i++) row[i] = Math.min(prev[i], prev[i + half]);
    table.push(row);
  }
  const first = new Array(n);
  const seen = new Map();
  for (let i = n - 1; i >= 0; i--) {
    seen.set(s[i], i);
    first[i] = Array.from(seen.values(), (p) => p - i).sort((a, b) => a - b);
  }
  const raw = (i, j) => {
    const a = Math.min(rk[i], rk[j]), b = Math.max(rk[i], rk[j]);
    const level = 31 - Math.clz32(b - a);
    return Math.min(table[level][a + 1], table[level][b - (1 << level) + 1]);
  };
  const same = (i, j) => {
    const size = n - Math.max(i, j), fi = first[i], fj = first[j];
    let k = 0, x = 0, y = 0;
    while (x < fi.length || y < fj.length) {
      const a = x < fi.length ? fi[x] : n;
      const b = y < fj.length ? fj[y] : n;
      const t = Math.min(a, b);
      if (a === t) x++;
      if (b === t) y++;
      if (t >= size) break;
      if (k < t) {
        const got = raw(i + k, j + k);
        if (got < t - k) return Math.min(k + got, size);
      }
      if ((a === t ? 0 : back[i + t]) !== (b === t ? 0 : back[j + t])) return t;
      k = t + 1;
    }
    if (k < size) k += raw(i + k, j + k);
    return Math.min(k, size);
  };
  const code = (i, t) => (first[i].includes(t) ? 0 : back[i + t]);
  const starts = Array.from({ length: n }, (_, i) => i);
  starts.sort((i, j) => {
    if (i === j) return 0;
    const k = same(i, j);
    if (k === n - Math.max(i, j)) return j - i;
    return code(i, k) - code(j, k);
  });
  let total = 0;
  for (let p = 0; p < n; p++) {
    const shared = p ? same(starts[p - 1], starts[p]) : 0;
    total += n - starts[p] - shared;
  }
  return total;
}

console.log(countShapes(data[0]));
