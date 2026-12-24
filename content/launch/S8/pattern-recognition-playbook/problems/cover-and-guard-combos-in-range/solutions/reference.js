const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countCombos(lo, hi, coverModel, coverPrice, guardModel, guardPrice) {
  const guards = Array.from({ length: 1001 }, () => []);
  guardModel.forEach((model, i) => guards[model].push(guardPrice[i]));
  for (const g of guards) g.sort((p, q) => p - q);
  const covers = coverModel.map((model, i) => [model, coverPrice[i]]);
  covers.sort((p, q) => p[0] - q[0] || p[1] - q[1]);
  let total = 0, upper = 0, lower = 0, last = 0;
  for (const [model, x] of covers) {
    const prices = guards[model];
    if (model !== last) {
      upper = lower = prices.length;
      last = model;
    }
    while (upper > 0 && x + prices[upper - 1] > hi) upper--;
    while (lower > 0 && x + prices[lower - 1] >= lo) lower--;
    total += upper - lower;
  }
  return total;
}

const [n, m, lo, hi] = data;
let at = 4;
const take = (k) => data.slice(at, (at += k));
const a = take(n), b = take(n), c = take(m), d = take(m);
console.log(String(countCombos(lo, hi, a, b, c, d)));
