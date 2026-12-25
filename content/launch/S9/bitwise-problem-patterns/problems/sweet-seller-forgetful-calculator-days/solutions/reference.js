const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[i] is the number of boxes sold on day i + 1. Return the number of trusted stretches.
function trustedStretches(n, k, a) {
  let total = 0, s = 0, x = 0, left = 0;
  for (let right = 0; right < n; right++) {
    s += a[right];
    x ^= a[right];
    while (s - x > k) {
      s -= a[left];
      x ^= a[left];
      left++;
    }
    total += right - left + 1;
  }
  return total;
}

console.log(String(trustedStretches(data[0], data[1], data.slice(2))));
