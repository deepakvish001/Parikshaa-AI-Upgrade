const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s !== "").map(Number);
const [n, off] = data;
const prices = data.slice(2, 2 + n);

function newTags(prices, off) {
  return prices.filter((price) => price > off).map((price) => price - off);
}

const tags = newTags(prices, off);
console.log(tags.join(" ") + "\n" + prices.join(" "));
