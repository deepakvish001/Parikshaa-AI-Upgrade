const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Sort pos[lo, hi) by right end rs[...]. For every mural p in the left half, add to cnt[p]
// how many murals of the right half (later in the l-order) have a right end <= rs[p].
function mergeCount(rs, pos, tmp, cnt, lo, hi) {
  if (hi - lo <= 1) return;
  const mid = (lo + hi) >> 1;
  mergeCount(rs, pos, tmp, cnt, lo, mid);
  mergeCount(rs, pos, tmp, cnt, mid, hi);
  let i = lo, j = mid, k = lo;
  while (i < mid) {
    if (j < hi && rs[pos[j]] <= rs[pos[i]]) {
      tmp[k] = pos[j];
      j++;
    } else {
      const p = pos[i];
      cnt[p] += j - mid;
      tmp[k] = p;
      i++;
    }
    k++;
  }
  while (j < hi) tmp[k++] = pos[j++];
  for (let q = lo; q < hi; q++) pos[q] = tmp[q];
}

function countInside(l, r) {
  const n = l.length;
  // Sort by left end; on the same left end, the longer mural (bigger r) first.
  const order = Array.from({ length: n }, (_, i) => i);
  order.sort((a, b) => (l[a] !== l[b] ? l[a] - l[b] : r[b] - r[a]));
  const rs = new Float64Array(n);
  for (let p = 0; p < n; p++) rs[p] = r[order[p]];
  const pos = new Int32Array(n), tmp = new Int32Array(n), cnt = new Int32Array(n);
  for (let p = 0; p < n; p++) pos[p] = p;
  mergeCount(rs, pos, tmp, cnt, 0, n);
  const ans = new Array(n);
  for (let p = 0; p < n; p++) ans[order[p]] = cnt[p];
  return ans;
}

const n = Number(data[0]);
const l = new Array(n), r = new Array(n);
for (let i = 0; i < n; i++) {
  l[i] = Number(data[1 + 2 * i]);
  r[i] = Number(data[2 + 2 * i]);
}
process.stdout.write(countInside(l, r).join("\n") + "\n");
