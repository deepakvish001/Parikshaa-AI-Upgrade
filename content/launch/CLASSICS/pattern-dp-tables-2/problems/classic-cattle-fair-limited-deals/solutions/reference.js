const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the largest total profit with at most k deals.
function bestProfit(k, price) {
  k = Math.min(k, Math.floor(price.length / 2));
  const free = new Array(k + 1).fill(0);
  const hold = new Array(k + 1).fill(-Infinity);
  for (const today of price) {
    for (let j = 1; j <= k; j++) {
      hold[j] = Math.max(hold[j], free[j - 1] - today);
      free[j] = Math.max(free[j], hold[j] + today);
    }
  }
  return free[k];
}

console.log(String(bestProfit(data[1], data.slice(2))));
