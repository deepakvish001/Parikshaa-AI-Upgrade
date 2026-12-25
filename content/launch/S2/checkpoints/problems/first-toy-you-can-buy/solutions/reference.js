const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function firstToy(n, money, price) {
  for (let i = 0; i < n; i++) {
    if (price[i] <= money) return [i + 1, money - price[i]];
  }
  return [-1, money];
}

const [n, money] = data;
console.log(firstToy(n, money, data.slice(2, 2 + n)).join(" "));
