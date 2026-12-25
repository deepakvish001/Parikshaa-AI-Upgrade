const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// tunnels[d - 1] = [u, v] of day d, trips[j] = [l, r, k]. Return the answers.
function firstDays(n, tunnels, trips) {
  const never = tunnels.length + 1;
  const up = Int32Array.from({ length: n + 1 }, (_, i) => i);
  const when = new Int32Array(n + 1).fill(never);
  const many = new Int32Array(n + 1).fill(1);
  tunnels.forEach(([a, b], i) => {
    let u = a;
    let v = b;
    while (up[u] !== u) u = up[u];
    while (up[v] !== v) v = up[v];
    if (u === v) return;
    if (many[u] > many[v]) [u, v] = [v, u];
    up[u] = v;
    many[v] += many[u];
    when[u] = i + 1;
  });
  const joined = new Int32Array(n);
  for (let i = 1; i < n; i++) {
    let a = i;
    let b = i + 1;
    let day = 0;
    while (a !== b) {
      if (when[a] > when[b]) [a, b] = [b, a];
      day = when[a];
      if (day === never) break;
      a = up[a];
    }
    joined[i] = day;
  }
  // version i of the tree counts the days joined[1..i]
  const pool = n * 18 + 1;
  const lc = new Int32Array(pool);
  const rc = new Int32Array(pool);
  const cnt = new Int32Array(pool);
  const root = new Int32Array(n);
  let used = 1;
  for (let i = 1; i < n; i++) {
    let old = root[i - 1];
    let lo = 1;
    let hi = never;
    root[i] = used;
    while (lo < hi) {
      const node = used++;
      const mid = (lo + hi) >> 1;
      cnt[node] = cnt[old] + 1;
      if (joined[i] <= mid) {
        lc[node] = used;
        rc[node] = rc[old];
        old = lc[old];
        hi = mid;
      } else {
        lc[node] = lc[old];
        rc[node] = used;
        old = rc[old];
        lo = mid + 1;
      }
    }
    cnt[used++] = cnt[old] + 1;
  }
  return trips.map(([l, r, k]) => {
    let need = r - l - k;
    if (need <= 0) return 0;
    let a = root[l - 1];
    let b = root[r - 1];
    let lo = 1;
    let hi = never;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      const here = cnt[lc[b]] - cnt[lc[a]];
      if (need <= here) {
        a = lc[a];
        b = lc[b];
        hi = mid;
      } else {
        need -= here;
        a = rc[a];
        b = rc[b];
        lo = mid + 1;
      }
    }
    return lo < never ? lo : -1;
  });
}

const [n, m, q] = data;
const tunnels = [];
const trips = [];
let at = 3;
for (let i = 0; i < m; i++, at += 2) tunnels.push([data[at], data[at + 1]]);
for (let j = 0; j < q; j++, at += 3) trips.push([data[at], data[at + 1], data[at + 2]]);
console.log(firstDays(n, tunnels, trips).join("\n"));
