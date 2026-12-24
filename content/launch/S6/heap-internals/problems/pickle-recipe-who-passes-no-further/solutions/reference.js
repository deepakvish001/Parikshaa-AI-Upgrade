const [n, k] = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Count the members of the branch of k who teach nobody.
function endMembers(n, k) {
  const firstEnd = Math.floor(n / 2) + 1;
  let low = k, high = k, total = 0;
  while (low <= n) {
    const top = Math.min(high, n);
    if (top >= firstEnd) total += top - Math.max(low, firstEnd) + 1;
    low = 2 * low;
    high = 2 * high + 1;
  }
  return total;
}

console.log(endMembers(n, k));
