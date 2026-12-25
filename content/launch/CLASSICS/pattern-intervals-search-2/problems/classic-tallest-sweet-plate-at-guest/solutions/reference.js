const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// A total above 2^53 may be rounded, but it is then far above s, so the comparison stays right.
function side(v, length) {
  if (v > length) return (length * (2 * v - 1 - length)) / 2;
  return (v * (v - 1)) / 2 + length - (v - 1);
}

// Return the largest number of laddoos plate k can have.
function mostLaddoos(n, k, s) {
  let lo = 1;
  let hi = s;
  while (lo < hi) {
    const mid = Math.floor((lo + hi + 1) / 2);
    const total = mid + side(mid, k - 1) + side(mid, n - k);
    if (total <= s) lo = mid;
    else hi = mid - 1;
  }
  return lo;
}

console.log(mostLaddoos(data[0], data[1], data[2]));
