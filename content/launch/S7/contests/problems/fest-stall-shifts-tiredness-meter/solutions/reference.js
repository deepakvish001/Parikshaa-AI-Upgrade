const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// p[i] is the pay of slot i, k is the largest meter value allowed. Return the most money.
function bestEarning(p, k) {
  k = Math.min(k, p.length);
  let best = new Array(k + 1).fill(-Infinity);
  let now = new Array(k + 1).fill(-Infinity);
  best[0] = 0;
  for (const pay of p) {
    now.fill(-Infinity);
    for (let t = 0; t <= k; t++) {
      const down = Math.max(0, t - 2);
      now[down] = Math.max(now[down], best[t]);
      if (t < k) now[t + 1] = Math.max(now[t + 1], best[t] + pay);
    }
    [best, now] = [now, best];
  }
  return Math.max(...best);
}

console.log(String(bestEarning(data.slice(2), data[1])));
