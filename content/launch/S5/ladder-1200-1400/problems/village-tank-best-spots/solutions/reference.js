const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

let seed = 2024;
function nextRand() {
  seed = (seed * 1103515245 + 12345) % 2147483648;
  return seed;
}

// Quickselect: the k-th smallest value of a (k from 0), expected O(n). a is reordered.
// Three-way split around a random pivot, then keep only the part that holds place k.
function kthSmallest(a, k) {
  let lo = 0, hi = a.length - 1;
  for (;;) {
    const pivot = a[lo + (nextRand() % (hi - lo + 1))];
    let lt = lo, i = lo, gt = hi;
    while (i <= gt) {
      if (a[i] < pivot) { [a[lt], a[i]] = [a[i], a[lt]]; lt++; i++; }
      else if (a[i] > pivot) { [a[i], a[gt]] = [a[gt], a[i]]; gt--; }
      else i++;
    }
    if (k < lt) hi = lt - 1;
    else if (k > gt) lo = gt + 1;
    else return pivot;
  }
}

// Best tank coordinate on one axis: any value between the two middle values is best.
// The cost stays below 2^53, but the count of best points can pass it, so the product uses BigInt.
function bestOnLine(a) {
  const n = a.length;
  const lo = kthSmallest(a, (n - 1) >> 1);
  const hi = kthSmallest(a, n >> 1);
  let cost = 0;
  for (const v of a) cost += Math.abs(v - lo);
  return [cost, hi - lo + 1];
}

const n = Number(data[0]);
const xs = new Array(n), ys = new Array(n);
for (let i = 0; i < n; i++) {
  xs[i] = Number(data[1 + 2 * i]);
  ys[i] = Number(data[2 + 2 * i]);
}
const [cx, wx] = bestOnLine(xs);
const [cy, wy] = bestOnLine(ys);
console.log(String(cx + cy) + " " + String(BigInt(wx) * BigInt(wy)));
