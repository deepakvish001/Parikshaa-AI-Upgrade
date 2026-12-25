const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

let key, cnt, lf, rg, rk;

function meld(x, y) {
  if (!x) return y;
  if (!y) return x;
  if (key[y] > key[x]) [x, y] = [y, x];
  rg[x] = meld(rg[x], y);
  if (rk[lf[x]] < rk[rg[x]]) [lf[x], rg[x]] = [rg[x], lf[x]];
  rk[x] = rk[rg[x]] + 1;
  return x;
}

// arrays are indexed 1..n. Return the number of letters sorted.
function mostSorted(n, parent, a, c, k) {
  key = new Int32Array(n + 1);
  lf = new Int32Array(n + 1);
  rg = new Int32Array(n + 1);
  rk = new Int32Array(n + 1);
  cnt = new Float64Array(n + 1);
  const depth = new Int32Array(n + 1);
  for (let i = 2; i <= n; i++) depth[i] = depth[parent[i]] + 1;
  const root = new Int32Array(n + 1);
  let total = 0;
  for (let u = n; u >= 1; u--) {
    let heap = root[u];
    if (a[u] > 0) {
      key[u] = Math.max(0, depth[u] - k[u]);
      cnt[u] = a[u];
      rk[u] = 1;
      heap = meld(heap, u);
    }
    let room = c[u];
    while (heap && room > 0) {
      const used = Math.min(room, cnt[heap]);
      room -= used;
      total += used;
      cnt[heap] -= used;
      if (!cnt[heap]) heap = meld(lf[heap], rg[heap]);
    }
    while (heap && key[heap] >= depth[u]) heap = meld(lf[heap], rg[heap]);
    if (parent[u]) root[parent[u]] = meld(root[parent[u]], heap);
  }
  return total;
}

const n = data[0];
const parent = new Array(n + 1).fill(0), a = parent.slice(), c = parent.slice(), k = parent.slice();
for (let i = 1; i <= n; i++) [parent[i], a[i], c[i], k[i]] = data.slice(4 * i - 3, 4 * i + 1);
console.log(String(mostSorted(n, parent, a, c, k)));
