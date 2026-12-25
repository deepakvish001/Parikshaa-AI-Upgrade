const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// keys[i] is a string of 0 and 1, need[i] is how many beakers chemist i needs. Return the fewest rupees.
function cheapestBeakers(stock, price, keys, need) {
  const m = stock.length;
  const order = stock.map((_, j) => j).sort((a, b) => price[b] - price[a]); // the most expensive cupboard is bit 0
  const shortBy = new Float64Array(1 << m);
  const have = new Float64Array(1 << m);
  for (let c = 0; c < keys.length; c++) {
    let mask = 0;
    for (let i = 0; i < m; i++) if (keys[c][order[i]] === "1") mask |= 1 << i;
    shortBy[mask] += need[c];
  }
  for (let i = 0; i < m; i++) {
    for (let mask = 0; mask < 1 << m; mask++) {
      if ((mask >> i) & 1) shortBy[mask] += shortBy[mask ^ (1 << i)];
    }
  }
  let best = 0, cost = 0;
  for (let i = 0; i < m; i++) {
    const before = best;
    for (let mask = 1 << i; mask < 2 << i; mask++) {
      have[mask] = have[mask ^ (1 << i)] + stock[order[i]];
      best = Math.max(best, shortBy[mask] - have[mask]);
    }
    cost += (best - before) * price[order[i]];
  }
  return cost;
}

const m = Number(data[0]), k = Number(data[1]);
const stock = data.slice(2, 2 + m).map(Number);
const price = data.slice(2 + m, 2 + 2 * m).map(Number);
const keys = [], need = [];
for (let i = 0; i < k; i++) {
  keys.push(data[2 + 2 * m + 2 * i]);
  need.push(Number(data[3 + 2 * m + 2 * i]));
}
console.log(cheapestBeakers(stock, price, keys, need));
