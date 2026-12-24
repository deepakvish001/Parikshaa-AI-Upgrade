const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function windowsWithin(a, limit) {
  const n = a.length;
  const high = new Int32Array(n), low = new Int32Array(n);
  let left = 0, hf = 0, hb = 0, lf = 0, lb = 0, total = 0;
  for (let right = 0; right < n; right++) {
    while (hb > hf && a[high[hb - 1]] <= a[right]) hb--;
    high[hb++] = right;
    while (lb > lf && a[low[lb - 1]] >= a[right]) lb--;
    low[lb++] = right;
    while (a[high[hf]] - a[low[lf]] > limit) {
      left++;
      if (high[hf] < left) hf++;
      if (low[lf] < left) lf++;
    }
    total += right - left + 1;
  }
  return total;
}

function kthSwing(pulse, k) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
