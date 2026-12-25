const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// shifts = [[from, to, pay], ...]. Return the least pay with exactly k sentries, or -1.
function leastPay(hours, k, shifts) {
  shifts.sort((x, y) => x[0] - y[0]);
  const m = shifts.length;
  const top = shifts.reduce((best, s) => Math.max(best, s[2]), 0);
  const costs = new Float64Array(hours + 2);
  const used = new Int32Array(hours + 2);
  // the least [cost with fees, number of sentries], or null; the tree keeps the best over ends >= h
  const cheapest = (fee) => {
    costs.fill(Infinity);
    costs[hours + 1] = 0;
    used[hours + 1] = 0;
    let takenCost = 0;
    let takenCount = 0;
    let best = Infinity;
    let bestCount = 0;
    for (const [from, to, pay] of shifts) {
      let price = pay + fee;
      let one = 1;
      if (price < 0) {
        takenCost += price;
        takenCount++;
        price = 0;
        one = 0;
      }
      let cost = Infinity;
      let count = 0;
      for (let h = hours - from + 2; h > 0; h -= h & -h) {
        if (costs[h] < cost || (costs[h] === cost && used[h] < count)) {
          cost = costs[h];
          count = used[h];
        }
      }
      if (cost === Infinity) return null;
      cost += price;
      count += one;
      if (to === hours && (cost < best || (cost === best && count < bestCount))) {
        best = cost;
        bestCount = count;
      }
      for (let h = hours - to + 1; h <= hours + 1; h += h & -h) {
        if (cost < costs[h] || (cost === costs[h] && count < used[h])) {
          costs[h] = cost;
          used[h] = count;
        }
      }
    }
    return best === Infinity ? null : [best + takenCost, bestCount + takenCount];
  };
  let low = -top - 1;
  let high = m * top + 1;
  const fewest = cheapest(high);
  if (fewest === null || fewest[1] > k) return -1;
  while (low < high) {
    const fee = Math.floor((low + high) / 2);
    if (cheapest(fee)[1] <= k) high = fee;
    else low = fee + 1;
  }
  return cheapest(low)[0] - low * k;
}

const [hours, m, k] = data;
const shifts = [];
for (let i = 0; i < m; i++) shifts.push(data.slice(3 + 3 * i, 6 + 3 * i));
console.log(String(leastPay(hours, k, shifts)));
