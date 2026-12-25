const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the smallest starting cash when at most one person may move to the front.
function smallestCash(x) {
  const n = x.length;
  const total = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) total[i + 1] = total[i] + x[i];
  const after = total.slice();
  for (let i = n - 1; i >= 0; i--) after[i] = Math.min(after[i], after[i + 1]);
  let best = after[0];
  let before = 0;
  for (let j = 1; j <= n; j++) {
    best = Math.max(best, Math.min(x[j - 1] + before, after[j]));
    before = Math.min(before, total[j]);
  }
  return Math.max(0, -best);
}

console.log(String(smallestCash(data.slice(1))));
