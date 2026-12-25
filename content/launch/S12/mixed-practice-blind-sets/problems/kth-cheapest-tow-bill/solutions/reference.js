const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the k-th smallest (length * sum) over all runs of w.
function kthBill(w, k) {
  const n = w.length;
  const prefix = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + w[i];
  let lo = 1, hi = n * prefix[n];
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    let found = 0;
    for (let right = 1, left = 0; right <= n; right++) {
      while (left < right && (right - left) * (prefix[right] - prefix[left]) > mid) left++;
      found += right - left;
    }
    if (found >= k) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}

console.log(String(kthBill(data.slice(2), data[1])));
