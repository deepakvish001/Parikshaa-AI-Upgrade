const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// fee[i] and rest[i] belong to tournament i in date order. Return the largest total.
function bestEarning(n, fee, rest) {
  const best = new Array(n + 1).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    const after = Math.min(n, i + 1 + rest[i]);
    best[i] = Math.max(best[i + 1], fee[i] + best[after]);
  }
  return best[0];
}

const n = data[0];
console.log(String(bestEarning(n, data.slice(1, n + 1), data.slice(n + 1))));
