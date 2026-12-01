const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Iterative on purpose: the chain can be 10^5 runners long, deeper than Node's default stack
// is safe for. The recursive form relayTotal(i) = v[i] + relayTotal(next[i]) is the same sum.
// The total stays below 10^14 < 2^53, so a Number is exact.
function relayTotal(start, v, nx) {
  let total = 0;
  let i = start;
  while (i !== 0) {
    total += v[i];
    i = nx[i];
  }
  return total;
}

const n = Number(data[0]);
const v = new Array(n + 1).fill(0);
const nx = new Array(n + 1).fill(0);
for (let i = 1; i <= n; i++) v[i] = Number(data[i]);
for (let i = 1; i <= n; i++) nx[i] = Number(data[n + i]);
process.stdout.write(String(relayTotal(1, v, nx)) + "\n");
