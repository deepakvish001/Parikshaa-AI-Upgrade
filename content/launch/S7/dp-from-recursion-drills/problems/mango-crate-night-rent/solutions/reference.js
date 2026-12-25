const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestProfit(prices, rent, fee) {
  let freeMoney = 0;
  let held = -prices[0];
  for (let i = 1; i < prices.length; i++) {
    const kept = held - rent;
    const sold = kept + prices[i] - fee;
    held = Math.max(kept, freeMoney - prices[i]);
    freeMoney = Math.max(freeMoney, sold);
  }
  return freeMoney;
}

console.log(bestProfit(data.slice(3), data[1], data[2]));
