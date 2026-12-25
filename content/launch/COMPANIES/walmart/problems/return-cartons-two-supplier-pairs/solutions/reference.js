const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function mergeablePairs(n, k, units, supplier) {
  const byRest = new Map();
  const byBoth = new Map();
  let total = 0;
  for (let i = 0; i < n; i++) {
    const rest = units[i] % k;
    const need = (k - rest) % k;
    total += (byRest.get(need) || 0) - (byBoth.get(need * 101 + supplier[i]) || 0);
    byRest.set(rest, (byRest.get(rest) || 0) + 1);
    byBoth.set(rest * 101 + supplier[i], (byBoth.get(rest * 101 + supplier[i]) || 0) + 1);
  }
  return total;
}

const n = data[0];
const k = data[1];
console.log(String(mergeablePairs(n, k, data.slice(2, 2 + n), data.slice(2 + n, 2 + 2 * n))));
