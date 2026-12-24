const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function cheapestDescent(price) {
  const n = price.length;
  const best = price[n - 1].slice();
  for (let i = n - 2; i >= 0; i--) {
    for (let j = 0; j <= i; j++) best[j] = price[i][j] + Math.min(best[j], best[j + 1]);
  }
  return best[0];
}

const price = [];
let at = 1;
for (let i = 0; i < data[0]; i++) {
  price.push(data.slice(at, at + i + 1));
  at += i + 1;
}
console.log(cheapestDescent(price));
