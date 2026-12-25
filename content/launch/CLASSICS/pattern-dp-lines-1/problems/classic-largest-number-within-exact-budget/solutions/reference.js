const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// price[0] is the price of digit 1. Return the number as a string.
function largestNumber(price, budget) {
  const most = new Int32Array(budget + 1).fill(-1);
  most[0] = 0;
  for (let money = 1; money <= budget; money++) {
    let longest = -1;
    for (const cost of price) {
      if (cost <= money && most[money - cost] >= 0) longest = Math.max(longest, most[money - cost] + 1);
    }
    most[money] = longest;
  }
  if (most[budget] <= 0) return "0";
  let digits = "";
  let money = budget;
  while (money > 0) {
    for (let d = 9; d >= 1; d--) {
      const cost = price[d - 1];
      if (cost <= money && most[money - cost] === most[money] - 1) {
        digits += d;
        money -= cost;
        break;
      }
    }
  }
  return digits;
}

console.log(largestNumber(data.slice(1), data[0]));
