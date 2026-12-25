const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// log[i] is 0 for a missed second. Return the number of certain seconds, or -1.
function certainSeconds(n, m, log) {
  const low = log.map((v) => v || 1);
  const high = log.map((v) => v || m);
  for (let i = 1; i < n; i++) {
    low[i] = Math.max(low[i], low[i - 1] - 1);
    high[i] = Math.min(high[i], high[i - 1] + 1);
  }
  let certain = 0;
  for (let i = n - 1; i >= 0; i--) {
    if (i + 1 < n) {
      low[i] = Math.max(low[i], low[i + 1] - 1);
      high[i] = Math.min(high[i], high[i + 1] + 1);
    }
    if (low[i] > high[i]) return -1;
    if (low[i] === high[i]) certain++;
  }
  return certain;
}

const [n, m] = data;
console.log(certainSeconds(n, m, data.slice(2)));
