const d = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function fewestNights(n, k, a) {
  let total = 0, low = a[0], high = a[0];
  for (const x of a) {
    total += x;
    low = Math.min(low, x);
    high = Math.max(high, x);
  }
  if (low === high) return 0;
  if (n === k) return -1;
  const need = total - k * low;
  const start = Math.max(high, Math.ceil(need / (n - k)));
  for (let target = start; target < start + k; target++) {
    const rest = n * target - total;
    if (rest % k === 0) return rest / k;
  }
  return -1;
}

console.log(fewestNights(d[0], d[1], d.slice(2)));
