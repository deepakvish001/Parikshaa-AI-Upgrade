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

function countReturning(s, g) {
  const n = s.length;
  const [sa, , lcp] = build(s);
  const deep = new Int32Array(n + 1), first = new Int32Array(n + 1), last = new Int32Array(n + 1);
  first[0] = n;
  let top = 0, total = 0;
  for (let p = 1; p <= n; p++) {
    const depth = p < n ? lcp[p] : 0;
    let low = sa[p - 1], high = sa[p - 1];
    while (deep[top] > depth) {
      low = Math.min(low, first[top]);
      high = Math.max(high, last[top]);
      const node = deep[top--];
      total += Math.max(0, Math.min(node, high - low - g) - Math.max(depth, deep[top]));
    }
    if (deep[top] === depth) {
      first[top] = Math.min(first[top], low);
      last[top] = Math.max(last[top], high);
    } else {
      deep[++top] = depth;
      first[top] = low;
      last[top] = high;
    }
  }
  return total;
}

console.log(String(countReturning(data[0], Number(data[1]))));
