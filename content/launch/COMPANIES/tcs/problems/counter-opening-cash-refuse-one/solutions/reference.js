const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a holds the requests in order. Return the smallest opening cash.
function openingCash(a) {
  const n = a.length;
  const total = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) total[i + 1] = total[i] + a[i];
  const after = total.slice();
  for (let i = n - 1; i >= 0; i--) after[i] = Math.min(after[i], after[i + 1]);
  let best = after[0];
  let before = 0;
  for (let i = 1; i <= n; i++) {
    if (a[i - 1] < 0) best = Math.max(best, Math.min(before, after[i] - a[i - 1]));
    before = Math.min(before, total[i]);
  }
  return 0 - best;
}

console.log(String(openingCash(data.slice(1))));
