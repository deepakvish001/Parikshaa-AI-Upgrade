const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function maxEarning(pay, k) {
  const none = -1e12;
  let best = new Array(k + 1).fill(none);
  best[0] = 0;
  for (const money of pay) {
    const after = new Array(k + 1).fill(none);
    for (let heat = 0; heat <= k; heat++) {
      const cool = Math.max(0, heat - 2);
      after[cool] = Math.max(after[cool], best[heat]);
      if (heat < k) after[heat + 1] = Math.max(after[heat + 1], best[heat] + money);
    }
    best = after;
  }
  return Math.max(...best);
}

console.log(maxEarning(data.slice(2), data[1]));
