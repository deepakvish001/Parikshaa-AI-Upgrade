const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestLoad(n, W, weight, price) {
  const best = new Array(W + 1).fill(0);
  for (let i = 0; i < n; i++) {
    for (let room = W; room >= weight[i]; room--) {
      best[room] = Math.max(best[room], best[room - weight[i]] + price[i]);
    }
  }
  return best[W];
}

const n = data[0], W = data[1];
const weight = [], price = [];
for (let i = 0; i < n; i++) {
  weight.push(data[2 + 2 * i]);
  price.push(data[3 + 2 * i]);
}
console.log(bestLoad(n, W, weight, price));
