const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The count is at most about 5 * 10^9, far below 2^53, so Numbers are exact.
let tmp = [];

// Sort a[lo..hi] and return the inversions inside it (pairs i < j with a[i] > a[j]).
function sortCount(a, lo, hi) {
  if (lo >= hi) return 0;
  const mid = lo + ((hi - lo) >> 1);
  let inv = sortCount(a, lo, mid) + sortCount(a, mid + 1, hi);
  let i = lo;
  let j = mid + 1;
  let w = lo;
  while (i <= mid && j <= hi) {
    if (a[i] <= a[j]) tmp[w++] = a[i++];
    else {
      inv += mid - i + 1;
      tmp[w++] = a[j++];
    }
  }
  while (i <= mid) tmp[w++] = a[i++];
  while (j <= hi) tmp[w++] = a[j++];
  for (w = lo; w <= hi; w++) a[w] = tmp[w];
  return inv;
}

function countCrossings(p) {
  const b = p.slice();
  tmp = new Array(b.length).fill(0);
  return sortCount(b, 0, b.length - 1);
}

// Change in the crossing count when the right ends of ropes x and y (0-based) are swapped.
function swapDelta(p, x, y) {
  if (x === y) return 0;
  if (x > y) [x, y] = [y, x];
  const u = p[x];
  const v = p[y];
  const sign = u < v ? 1 : -1;
  const lo = Math.min(u, v);
  const hi = Math.max(u, v);
  let c = 0;
  for (let z = x + 1; z < y; z++) if (lo < p[z] && p[z] < hi) c++;
  return sign * (1 + 2 * c);
}

const n = Number(data[0]);
const q = Number(data[1]);
const p = [];
for (let i = 0; i < n; i++) p.push(Number(data[2 + i]));
let total = countCrossings(p);
const out = [String(total)];
let pos = 2 + n;
for (let t = 0; t < q; t++) {
  const x = Number(data[pos]) - 1;
  const y = Number(data[pos + 1]) - 1;
  pos += 2;
  total += swapDelta(p, x, y);
  [p[x], p[y]] = [p[y], p[x]];
  out.push(String(total));
}
process.stdout.write(out.join("\n") + "\n");
