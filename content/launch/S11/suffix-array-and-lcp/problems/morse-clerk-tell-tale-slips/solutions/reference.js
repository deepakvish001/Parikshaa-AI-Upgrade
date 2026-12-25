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

function bits(x) {
  let many = 0;
  for (; x; x &= x - 1) many++;
  return many;
}

function tellTaleWords(s) {
  const n = s.length;
  const t = Array.from(s, (ch) => ch.charCodeAt(0) - 97);
  const [sa, , lcp] = build(t);
  let words = 0, length = 0;
  const close = (node) => {
    const here = node[2] * bits(node[1]) - node[3];
    words += here;
    length += here * (node[0] + 2);
  };
  const attach = (node, mask, deep) => {
    node[1] |= mask;
    if (deep > node[0]) {
      node[2]++;
      node[3] += bits(mask);
    }
  };
  const st = [[0, 0, 0, 0]];
  for (let p = 1; p <= n; p++) {
    const i = sa[p - 1];
    let mask = i ? 1 << t[i - 1] : 0, deep = n - i;
    const common = p < n ? lcp[p] : 0;
    while (st[st.length - 1][0] > common) {
      const node = st.pop();
      attach(node, mask, deep);
      close(node);
      deep = node[0];
      mask = node[1];
    }
    if (st[st.length - 1][0] < common) st.push([common, 0, 0, 0]);
    attach(st[st.length - 1], mask, deep);
  }
  for (const c of t) st[0][1] |= 1 << c;
  close(st[0]);
  return [words, length];
}

console.log(tellTaleWords(data[0]).join(" "));
