const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const left = [0], right = [0], slope = [0], base = [0], lazy = [0];
let xs = [];

function add(node, value) {
  if (!node) return;
  base[node] += value;
  lazy[node] += value;
}

function push(node) {
  if (!lazy[node]) return;
  add(left[node], lazy[node]);
  add(right[node], lazy[node]);
  lazy[node] = 0;
}

function insert(node, lo, hi, m, b) {
  if (!node) {
    left.push(0);
    right.push(0);
    slope.push(m);
    base.push(b);
    lazy.push(0);
    return base.length - 1;
  }
  push(node);
  const mid = (lo + hi) >> 1;
  if (m * xs[mid] + b < slope[node] * xs[mid] + base[node]) {
    [m, slope[node]] = [slope[node], m];
    [b, base[node]] = [base[node], b];
  }
  if (lo < hi) {
    if (m * xs[lo] + b < slope[node] * xs[lo] + base[node]) left[node] = insert(left[node], lo, mid, m, b);
    else if (m * xs[hi] + b < slope[node] * xs[hi] + base[node]) right[node] = insert(right[node], mid + 1, hi, m, b);
  }
  return node;
}

function merge(a, c, lo, hi) {
  if (!a || !c) return a || c;
  push(a);
  push(c);
  if (lo < hi) {
    const mid = (lo + hi) >> 1;
    left[a] = merge(left[a], left[c], lo, mid);
    right[a] = merge(right[a], right[c], mid + 1, hi);
  }
  return insert(a, lo, hi, slope[c], base[c]);
}

function desiltCost(n, parent, w, s, g) {
  xs = [...new Set(w.slice(1))].sort((a, b) => a - b);
  const size = xs.length;
  const below = new Array(n + 1).fill(0), dp = new Array(n + 1).fill(0), root = new Array(n + 1).fill(0);
  const kids = Array.from({ length: n + 1 }, () => []);
  for (let i = 2; i <= n; i++) kids[parent[i]].push(i);
  for (let v = n; v >= 1; v--) {
    let tree = 0;
    for (const c of kids[v]) {
      add(root[c], below[v] - dp[c]);
      tree = merge(tree, root[c], 0, size - 1);
    }
    tree = insert(tree, 0, size - 1, s[v], g[v] + below[v]);
    root[v] = tree;
    const x = w[v];
    let best = Infinity, node = tree, lo = 0, hi = size - 1;
    while (node) {
      push(node);
      best = Math.min(best, slope[node] * x + base[node]);
      if (lo === hi) break;
      const mid = (lo + hi) >> 1;
      if (x <= xs[mid]) {
        node = left[node];
        hi = mid;
      } else {
        node = right[node];
        lo = mid + 1;
      }
    }
    dp[v] = best;
    if (v > 1) below[parent[v]] += dp[v];
  }
  return dp[1];
}

const n = data[0];
const parent = [0, 0, ...data.slice(1, n)];
const w = [0, ...data.slice(n, 2 * n)];
const s = [0, ...data.slice(2 * n, 3 * n)];
const g = [0, ...data.slice(3 * n, 4 * n)];
console.log(String(desiltCost(n, parent, w, s, g)));
