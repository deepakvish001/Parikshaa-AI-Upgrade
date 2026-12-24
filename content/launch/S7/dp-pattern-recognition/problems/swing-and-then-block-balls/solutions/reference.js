const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function maxRuns(runs, rest) {
  const n = runs.length;
  const best = new Array(n + 1).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    const after = Math.min(n, i + rest[i] + 1);
    best[i] = Math.max(best[i + 1], runs[i] + best[after]);
  }
  return best[0];
}

const n = data[0];
console.log(maxRuns(data.slice(1, n + 1), data.slice(n + 1)));
