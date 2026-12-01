const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// s is (right pan) - (dal pan) for the weights before i in this half.
// Every |s| is at most 2.4 * 10^10, far below 2^53, so a Number is exact.
function collectSums(w, i, end, s, out) {
  if (i === end) {
    out.push(s);
    return;
  }
  collectSums(w, i + 1, end, s + w[i], out); // weight i on the right pan
  collectSums(w, i + 1, end, s - w[i], out); // weight i on the dal pan
  collectSums(w, i + 1, end, s, out); // weight i stays in the box
}

// first position in a (sorted) with a value >= v
function lowerBound(a, v) {
  let lo = 0;
  let hi = a.length;
  while (lo < hi) {
    const m = (lo + hi) >>> 1;
    if (a[m] < v) lo = m + 1;
    else hi = m;
  }
  return lo;
}

function countWays(w, x) {
  const n = w.length;
  const mid = Math.floor(n / 2);
  const left = [];
  const right = [];
  collectSums(w, 0, mid, 0, left);
  collectSums(w, mid, n, 0, right);
  const L = Float64Array.from(left).sort();
  const R = Float64Array.from(right).sort();
  let total = 0; // at most 3^24, below 2^53: exact
  for (const s of L) {
    const need = x - s;
    total += lowerBound(R, need + 1) - lowerBound(R, need);
  }
  return total;
}

const n = Number(data[0]);
const x = Number(data[1]);
const w = [];
for (let i = 0; i < n; i++) w.push(Number(data[2 + i]));
process.stdout.write(String(countWays(w, x)) + "\n");
