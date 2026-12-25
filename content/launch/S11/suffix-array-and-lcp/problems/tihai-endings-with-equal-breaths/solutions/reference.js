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

function matcher(s) {
  const n = s.length;
  const [, rk, lcp] = build(Array.from(s, (ch) => ch.charCodeAt(0)));
  const table = [lcp];
  for (let half = 1; 2 * half <= n; half *= 2) {
    const last = table[table.length - 1];
    const row = new Int32Array(last.length - half);
    for (let i = 0; i < row.length; i++) row[i] = Math.min(last[i], last[i + half]);
    table.push(row);
  }
  return (i, j) => {
    const a = Math.min(rk[i], rk[j]), b = Math.max(rk[i], rk[j]);
    const k = 31 - Math.clz32(b - a);
    return Math.min(table[k][a + 1], table[k][b - (1 << k) + 1]);
  };
}

function countThrice(g, s) {
  const n = s.length;
  const ahead = matcher(s);
  const behind = matcher(s.split("").reverse().join(""));
  let total = 0;
  for (let size = 1; 3 * size + 2 * g <= n; size++) {
    const d = size + g;
    for (let c = 0; c < n - 2 * d; c += size) {
      const a = c + d, b = c + 2 * d;
      if (s[c] !== s[a] || s[c] !== s[b]) continue;
      const forward = Math.min(ahead(c, a), ahead(a, b));
      const back = Math.min(behind(n - 1 - c, n - 1 - a), behind(n - 1 - a, n - 1 - b));
      const low = Math.max(c - size + 1, c - back + 1);
      const high = Math.min(c, c + forward - size);
      if (high >= low) total += high - low + 1;
    }
  }
  return total;
}

console.log(countThrice(Number(data[0]), data[1]));
