const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// price[0] is spot 1. Change the array and return the number of swaps.
function oneRound(price) {
  const n = price.length;
  let swaps = 0;
  for (let i = (n >> 1) - 1; i >= 0; i--) {
    let c = 2 * i + 1;
    if (c + 1 < n && price[c + 1] < price[c]) c++;
    if (price[c] < price[i]) {
      [price[i], price[c]] = [price[c], price[i]];
      swaps++;
    }
  }
  return swaps;
}

const price = data.slice(1);
console.log(oneRound(price));
console.log(price.join(" "));
