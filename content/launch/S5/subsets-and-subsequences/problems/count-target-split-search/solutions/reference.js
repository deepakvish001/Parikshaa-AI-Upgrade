const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Pick or skip each of a[i..end-1]; sum is the total of the items picked so far.
// Sums stay below 2^53, so a Number is exact.
function collectSums(a, i, end, sum, out) {
  // Base case: every item of this half is decided, so sum is the sum of one subset.
  if (i === end) {
    out.push(sum);
    return;
  }
  collectSums(a, i + 1, end, sum + a[i], out); // pick a[i]
  collectSums(a, i + 1, end, sum, out); // skip a[i]
}

// First index in sorted arr with arr[index] >= x (or > x when strict).
function bound(arr, x, strict) {
  let lo = 0;
  let hi = arr.length;
  while (lo < hi) {
    const m = (lo + hi) >>> 1;
    if (arr[m] < x || (strict && arr[m] === x)) lo = m + 1;
    else hi = m;
  }
  return lo;
}

function countTarget(a, k) {
  const n = a.length;
  const mid = Math.floor(n / 2);
  // The empty subset of each half is a leaf too (its sum is 0).
  const leftList = [];
  collectSums(a, 0, mid, 0, leftList);
  // Sorted left sums make the searches walk the right sums in order: cache friendly, faster.
  const left = Float64Array.from(leftList).sort();
  const rightList = [];
  collectSums(a, mid, n, 0, rightList);
  const right = Float64Array.from(rightList).sort();
  // The answer is at most 2^40, below 2^53: a Number is exact.
  let total = 0;
  for (const s of left) {
    const need = k - s;
    total += bound(right, need, true) - bound(right, need, false);
  }
  return total;
}

const n = Number(data[0]);
const k = Number(data[1]);
const a = [];
for (let i = 0; i < n; i++) a.push(Number(data[2 + i]));
process.stdout.write(String(countTarget(a, k)) + "\n");
