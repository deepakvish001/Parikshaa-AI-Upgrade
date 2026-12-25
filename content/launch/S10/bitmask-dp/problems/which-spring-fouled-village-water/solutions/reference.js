const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// tests is a list of [a, b, mask]. Return the smallest sure cost, or -1.
function cheapestSearch(n, tests) {
  const far = 1000000000;
  const cost = new Int32Array(1 << n);
  for (let left = 1; left < 1 << n; left++) {
    let best = (left & (left - 1)) === 0 ? 0 : far;
    if (best !== 0) {
      for (const [a, b, mask] of tests) {
        const yes = left & mask;
        if (yes === 0 || yes === left) continue;
        const value = Math.max(a + cost[yes], b + cost[left ^ yes]);
        if (value < best) best = value;
      }
    }
    cost[left] = best;
  }
  return cost[(1 << n) - 1] >= far ? -1 : cost[(1 << n) - 1];
}

const n = Number(data[0]);
const m = Number(data[1]);
const tests = [];
for (let k = 0; k < m; k++) {
  const s = data[4 + 3 * k];
  let mask = 0;
  for (let i = 0; i < n; i++) if (s[i] === "1") mask |= 1 << i;
  tests.push([Number(data[2 + 3 * k]), Number(data[3 + 3 * k]), mask]);
}
console.log(cheapestSearch(n, tests));
