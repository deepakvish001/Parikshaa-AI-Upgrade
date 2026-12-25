const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestProfit(price, d, c) {
  let best = 0;
  let cheapest = Infinity;
  for (let j = d; j < price.length; j++) {
    const i = j - d;
    cheapest = Math.min(cheapest, price[i] - c * i);
    best = Math.max(best, price[j] - c * j - cheapest);
  }
  return best;
}

console.log(String(bestProfit(data.slice(3), data[1], data[2])));
