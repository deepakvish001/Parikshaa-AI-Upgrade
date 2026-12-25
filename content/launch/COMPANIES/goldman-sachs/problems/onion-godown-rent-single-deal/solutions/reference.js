const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// price[0] is the price of day 1. Return [profit, buy day, sell day].
function bestDeal(k, c, price) {
  let low = Infinity;
  let buy = 0;
  let best = [0, 0, 0];
  for (let s = k + 1; s <= price.length; s++) {
    const b = s - k;
    const key = price[b - 1] - c * b;
    if (key <= low) { low = key; buy = b; }
    const profit = price[s - 1] - c * s - low;
    if (profit > best[0] || (profit === best[0] && profit > 0 && s - buy < best[2] - best[1])) best = [profit, buy, s];
  }
  return best;
}

const [n, k, c] = data;
console.log(bestDeal(k, c, data.slice(3, 3 + n)).join(" "));
