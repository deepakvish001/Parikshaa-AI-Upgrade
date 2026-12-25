const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// runs has one number per over. Return the number of good ways.
function countCuts(runs) {
  const n = runs.length;
  const p = new Array(n + 1).fill(0);
  for (let k = 0; k < n; k++) p[k + 1] = p[k] + runs[k];
  let total = 0;
  let lo = 0;
  let hi = 0;
  for (let i = 1; i < n - 1; i++) {
    lo = Math.max(lo, i + 1);
    while (lo < n && p[lo] < 2 * p[i]) lo++;
    hi = Math.max(hi, lo);
    while (hi < n && 2 * p[hi] <= p[n] + p[i]) hi++;
    total += hi - lo;
  }
  return total;
}

console.log(String(countCuts(data.slice(1, data[0] + 1))));
