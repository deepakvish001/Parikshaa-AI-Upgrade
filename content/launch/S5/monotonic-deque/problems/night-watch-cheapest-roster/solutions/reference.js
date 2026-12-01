const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0).map(Number);

// Nights are 1..n. Night 0 and night n + 1 are pretend guards that cost nothing.
// best[i] = the cheapest roster for nights 1..i that has a guard on night i and no k nights in a row
// without a guard: best[i] = cost[i] + min(best[i - k .. i - 1]).
// The deque is an Int32Array with head and tail: nights whose best rises from front to back.
// Totals stay below 10^10, far under 2^53, so plain numbers are exact.
function cheapestRoster(c, k) {
  const n = c.length;
  const cost = new Float64Array(n + 2);
  const best = new Float64Array(n + 2);
  for (let i = 1; i <= n; i++) cost[i] = c[i - 1];
  const dq = new Int32Array(n + 2);
  let head = 0;
  let tail = 0;
  dq[tail++] = 0;
  for (let i = 1; i <= n + 1; i++) {
    if (dq[head] < i - k) head++;
    best[i] = cost[i] + best[dq[head]];
    while (tail > head && best[dq[tail - 1]] >= best[i]) tail--;
    dq[tail++] = i;
  }
  return best[n + 1];
}

const n = data[0];
const k = data[1];
console.log(String(cheapestRoster(data.slice(2, 2 + n), k)));
