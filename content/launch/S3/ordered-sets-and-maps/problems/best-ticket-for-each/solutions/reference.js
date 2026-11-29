const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
// JavaScript has no sorted set. Sort the rooms once by (price, -number): slot k holds room
// ord[k]. A Fenwick tree marks the open slots; the open room with the largest price <= b, and
// the smallest number on a tie, is the last open slot among the slots with price <= b.
// Values are at most 10^9, so Number is exact.
const n = data[0], m = data[1];
const p = [], c = [], b = [], s = [];
for (let i = 0; i < n; i++) {
  p.push(data[2 + 2 * i]);
  c.push(data[3 + 2 * i]);
}
const base = 2 + 2 * n;
for (let j = 0; j < m; j++) {
  b.push(data[base + 2 * j]);
  s.push(data[base + 1 + 2 * j]);
}
const idx = (k) => Array.from({ length: k }, (_, i) => i);
const ord = idx(n).sort((x, y) => p[x] - p[y] || y - x);
const bySeats = idx(n).sort((x, y) => c[y] - c[x] || x - y);
const fam = idx(m).sort((x, y) => s[y] - s[x] || x - y);
const slotOf = new Int32Array(n);
ord.forEach((room, k) => (slotOf[room] = k));
const keys = ord.map((room) => p[room]);
const tree = new Int32Array(n + 1);
let top = 1;
while (top * 2 <= n) top *= 2;
const ans = new Array(m).fill(-1);
let nxt = 0;
for (const j of fam) {
  while (nxt < n && c[bySeats[nxt]] >= s[j]) {
    for (let k = slotOf[bySeats[nxt]] + 1; k <= n; k += k & -k) tree[k]++;
    nxt++;
  }
  let lo = 0, hi = n;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (keys[mid] <= b[j]) lo = mid + 1;
    else hi = mid;
  }
  let have = 0;
  for (let k = lo; k > 0; k -= k & -k) have += tree[k];
  if (have === 0) continue;
  let pos = 0, r = have;
  for (let step = top; step > 0; step >>= 1) {
    if (pos + step <= n && tree[pos + step] < r) {
      pos += step;
      r -= tree[pos];
    }
  }
  for (let k = pos + 1; k <= n; k += k & -k) tree[k]--;
  ans[j] = ord[pos] + 1;
}
process.stdout.write(ans.join("\n") + "\n");
