const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the largest product (a BigInt) of an unbroken stretch of at least one card.
function bestProduct(card) {
  let high = BigInt(card[0]);
  let low = high;
  let best = high;
  for (let i = 1; i < card.length; i++) {
    const x = BigInt(card[i]);
    const a = high * x;
    const b = low * x;
    high = x > a ? x : a;
    if (b > high) high = b;
    low = x < a ? x : a;
    if (b < low) low = b;
    if (high > best) best = high;
  }
  return best;
}

console.log(String(bestProduct(data.slice(1))));
