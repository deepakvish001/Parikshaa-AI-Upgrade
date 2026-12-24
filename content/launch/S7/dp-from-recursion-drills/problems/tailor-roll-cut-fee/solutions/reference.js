const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// price[size - 1] is the price of a piece of size metres.
function bestCloth(n, k, f, price) {
  const best = new Array(n + 1).fill(0);
  for (let x = 1; x <= n; x++) {
    let top = x <= k ? price[x - 1] : -1000000000;
    for (let len = 1; len <= k && len < x; len++) {
      top = Math.max(top, price[len - 1] - f + best[x - len]);
    }
    best[x] = top;
  }
  return best[n];
}

console.log(bestCloth(data[0], data[1], data[2], data.slice(3)));
