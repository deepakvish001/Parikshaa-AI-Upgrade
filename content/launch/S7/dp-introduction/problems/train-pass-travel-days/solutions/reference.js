const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function cheapestPasses(days, lengths, prices) {
  const money = new Array(days.length + 1).fill(0);
  const first = new Array(lengths.length).fill(0);
  for (let i = 0; i < days.length; i++) {
    let best = Infinity;
    for (let j = 0; j < lengths.length; j++) {
      while (days[first[j]] <= days[i] - lengths[j]) first[j]++;
      best = Math.min(best, money[first[j]] + prices[j]);
    }
    money[i + 1] = best;
  }
  return money[days.length];
}

const k = data[1];
const lengths = [];
const prices = [];
for (let j = 0; j < k; j++) {
  lengths.push(data[2 + 2 * j]);
  prices.push(data[3 + 2 * j]);
}
console.log(cheapestPasses(data.slice(2 + 2 * k), lengths, prices));
