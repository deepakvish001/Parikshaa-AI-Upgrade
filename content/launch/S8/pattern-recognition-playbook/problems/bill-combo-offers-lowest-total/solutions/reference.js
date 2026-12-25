const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the lowest total of the bill. Totals stay below 2^53.
function lowestBill(price, d) {
  const n = price.length;
  const best = new Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) {
    let low = best[i - 1] + price[i - 1];
    if (i >= 2) low = Math.min(low, best[i - 2] + Math.max(0, price[i - 2] + price[i - 1] - d));
    if (i >= 3) {
      const a = price[i - 3], b = price[i - 2], c = price[i - 1];
      low = Math.min(low, best[i - 3] + a + b + c - Math.min(a, b, c));
    }
    best[i] = low;
  }
  return best[n];
}

const [n, d, ...price] = data;
console.log(String(lowestBill(price, d)));
