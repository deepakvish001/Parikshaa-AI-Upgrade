const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Every total is below 2^53, so plain numbers are exact.
function bestSum(k, a) {
  let best = new Array(k).fill(-1);
  best[0] = 0;
  for (const x of a) {
    const next = best.slice();
    for (const total of best) {
      if (total < 0) continue;
      const s = total + x;
      if (next[s % k] <= 0) next[s % k] = s;
    }
    best = next;
  }
  return best[0];
}

console.log(String(bestSum(data[1], data.slice(2))));
