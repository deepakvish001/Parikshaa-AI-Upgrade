const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// have has m numbers, rate has m - 1. Return [trades, cards left].
function tradeStars(m, have, rate) {
  let trades = 0;
  let left = 0;
  let carry = 0;
  for (let i = 0; i < m - 1; i++) {
    const c = have[i] + carry;
    carry = Math.floor(c / rate[i]);
    trades += carry;
    left += c % rate[i];
  }
  left += have[m - 1] + carry;
  return [trades, left];
}

const m = data[0];
console.log(tradeStars(m, data.slice(1, 1 + m), data.slice(1 + m)).join(" "));
