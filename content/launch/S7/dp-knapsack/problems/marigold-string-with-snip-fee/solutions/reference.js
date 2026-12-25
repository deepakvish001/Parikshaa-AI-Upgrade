const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// price[k - 1] is the price of a piece of k feet
function bestProfit(L, m, c, price) {
  const best = new Array(L + 1).fill(0);
  for (let size = 1; size <= L; size++) {
    let top = size <= m ? price[size - 1] : -Infinity;
    for (let k = 1; k <= m && k < size; k++) {
      const value = price[k - 1] - c + best[size - k];
      if (value > top) top = value;
    }
    best[size] = top;
  }
  return best[L];
}

console.log(bestProfit(data[0], data[1], data[2], data.slice(3)));
