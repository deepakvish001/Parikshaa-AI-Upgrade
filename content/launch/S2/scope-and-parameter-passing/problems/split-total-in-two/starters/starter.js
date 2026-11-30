const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return [bestK, bestDiff]: the best k (1 <= k < n) and its difference
// |sum(a[0..k-1]) - sum(a[k..n-1])|. On a tie, keep the smallest k.
function bestSplit(a) {
  // TODO: your code here
  return [0, 0];
}

const n = Number(data[0]);
const a = [];
for (let i = 0; i < n; i++) a.push(Number(data[1 + i]));
const [bestK, bestDiff] = bestSplit(a);
process.stdout.write(bestK + " " + bestDiff + "\n");
