const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the k-th smallest of the shorter-way distances between all pairs of doors.
function kthWalk(n, L, k, a) {
  const sorted = Float64Array.from(a).sort();
  const doors = new Float64Array(2 * n);
  for (let i = 0; i < n; i++) {
    doors[i] = sorted[i];
    doors[i + n] = sorted[i] + L;
  }
  let low = 0;
  let high = Math.floor(L / 2);
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    let pairs = 0;
    for (let i = 0, j = 0; i < n; i++) {
      if (j <= i) j = i + 1;
      while (j < i + n && doors[j] <= doors[i] + mid) j++;
      pairs += j - i - 1;
    }
    if (pairs >= k) high = mid;
    else low = mid + 1;
  }
  return low;
}

const [n, L, k] = data;
console.log(String(kthWalk(n, L, k, data.slice(3, 3 + n))));
