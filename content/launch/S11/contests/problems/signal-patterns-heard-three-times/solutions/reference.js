const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function longestFit(tree, n, left, right) {
  const nodes = [];
  for (let a = left + n, b = right + n; a < b; a >>= 1, b >>= 1) {
    if (a & 1) nodes.push(tree[a++]);
    if (b & 1) nodes.push(tree[--b]);
  }
  let first = n;
  let last = 0;
  for (const node of nodes) {
    first = Math.min(first, node[0]);
    last = Math.max(last, node[node.length - 1]);
  }
  const middle = (first + last) >> 1;
  let best = 0;
  for (const node of nodes) {
    let lo = 0;
    let hi = node.length;
    while (lo < hi) {
      const m = (lo + hi) >> 1;
      if (node[m] <= middle) lo = m + 1;
      else hi = m;
    }
    if (lo > 0) best = Math.max(best, node[lo - 1] - first);
    if (lo < node.length) best = Math.max(best, last - node[lo]);
  }
  return best;
}

function cleanPatterns(s) {
  const n = s.length;
  let rk = new Int32Array(n);
  let fresh = new Int32Array(n);
  const sa = new Int32Array(n);
  const lcp = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) rk[i] = s.charCodeAt(i);
  const base = Math.max(n, 128) + 1;
  const key = new Float64Array(n);
  for (let k = 1; ; k *= 2) {
    for (let i = 0; i < n; i++) key[i] = (rk[i] * base + (i + k < n ? rk[i + k] + 1 : 0)) * n + i;
    key.sort();
    for (let i = 0; i < n; i++) sa[i] = key[i] % n;
    fresh[sa[0]] = 0;
    for (let i = 1; i < n; i++) fresh[sa[i]] = fresh[sa[i - 1]] + (Math.floor(key[i] / n) !== Math.floor(key[i - 1] / n) ? 1 : 0);
    [rk, fresh] = [fresh, rk];
    if (rk[sa[n - 1]] === n - 1) break;
  }
  for (let i = 0, same = 0; i < n; i++) {
    if (rk[i] === 0) { same = 0; continue; }
    const j = sa[rk[i] - 1];
    while (i + same < n && j + same < n && s[i + same] === s[j + same]) same++;
    lcp[rk[i]] = same;
    if (same) same--;
  }
  const tree = new Array(2 * n);
  for (let i = 0; i < n; i++) tree[n + i] = [sa[i]];
  for (let i = n - 1; i > 0; i--) {
    const a = tree[2 * i];
    const b = tree[2 * i + 1];
    const m = new Int32Array(a.length + b.length);
    for (let x = 0, y = 0, z = 0; z < m.length; z++) m[z] = y >= b.length || (x < a.length && a[x] < b[y]) ? a[x++] : b[y++];
    tree[i] = m;
  }
  let total = 0;
  const stack = [[0, 0]];
  for (let i = 1; i <= n; i++) {
    let left = i - 1;
    while (stack[stack.length - 1][0] > lcp[i]) {
      const [depth, from] = stack.pop();
      left = from;
      const parent = Math.max(lcp[i], stack[stack.length - 1][0]);
      const fit = i - left >= 3 ? longestFit(tree, n, left, i) : 0;
      total += Math.max(0, Math.min(depth, fit) - parent);
    }
    if (stack[stack.length - 1][0] < lcp[i]) stack.push([lcp[i], left]);
  }
  return total;
}

console.log(cleanPatterns(data[0]));
