const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function build(s) {
  const n = s.length;
  let m = 256;
  const sa = new Int32Array(n), rk = new Int32Array(n), lcp = new Int32Array(n), tmp = new Int32Array(n);
  const c = new Int32Array(Math.max(n, 256));
  for (let i = 0; i < n; i++) c[(rk[i] = s.charCodeAt(i))]++;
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
    if (h > 0) h--;
  }
  return [sa, rk, lcp];
}

function countRuns(s, k) {
  const n = s.length;
  if (k > n) return 0;
  const [sa, , low] = build(s);
  const lcp = new Int32Array(n + 1);
  lcp.set(low);
  const window = new Int32Array(n);
  let head = 0, tail = 0, total = 0;
  for (let right = 0; right < n; right++) {
    if (right > 0) {
      while (tail > head && lcp[window[tail - 1]] >= lcp[right]) tail--;
      window[tail++] = right;
    }
    const left = right - k + 1;
    if (left < 0) continue;
    let shared = n - sa[left];
    if (k > 1) {
      while (window[head] <= left) head++;
      shared = lcp[window[head]];
    }
    total += Math.max(0, shared - Math.max(lcp[left], lcp[right + 1]));
  }
  return total;
}

console.log(String(countRuns(data[0], Number(data[1]))));
