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

function tables(values) {
  const rows = [values];
  for (let half = 1; 2 * half <= values.length; half *= 2) {
    const last = rows[rows.length - 1];
    const row = new Int32Array(last.length - half);
    for (let i = 0; i < row.length; i++) row[i] = Math.min(last[i], last[i + half]);
    rows.push(row);
  }
  return rows;
}

// For each k: [first place, length] of entry k, or null.
function lookUp(s, ks) {
  const n = s.length, q = ks.length;
  const [sa, , lcp] = build(s);
  const low = tables(lcp), start = tables(sa);
  const on = Array.from({ length: n + 2 }, () => []);
  const off = Array.from({ length: n + 2 }, () => []);
  for (let p = 0; p < n; p++) {
    on[lcp[p] + 1].push(p);
    off[n - sa[p] + 1].push(p);
  }
  const order = Array.from({ length: q }, (_, i) => i).sort((a, b) => ks[a] - ks[b]);
  const answers = new Array(q).fill(null);
  const tree = new Int32Array(n + 1);
  const change = (p, by) => {
    for (let i = p + 1; i <= n; i += i & -i) tree[i] += by;
  };
  let alive = 0, at = 0, before = 0;
  for (let length = 1; length <= n; length++) {
    for (const p of on[length]) { change(p, 1); alive++; }
    for (const p of off[length]) { change(p, -1); alive--; }
    while (at < q && ks[order[at]] <= before + alive) {
      let need = ks[order[at]] - before, p = 0;
      for (let step = 1 << 16; step > 0; step >>= 1)
        if (p + step <= n && tree[p + step] < need) {
          p += step;
          need -= tree[p];
        }
      let end = p + 1;
      for (let b = low.length - 1; b >= 0; b--)
        if (end < low[b].length && low[b][end] >= length) end += 1 << b;
      const level = 31 - Math.clz32(end - p);
      answers[order[at]] = [Math.min(start[level][p], start[level][end - (1 << level)]) + 1, length];
      at++;
    }
    before += alive;
  }
  return answers;
}

const ks = data.slice(2).map(Number);
console.log(lookUp(data[0], ks).map((a) => (a === null ? "-1" : a.join(" "))).join("\n"));
