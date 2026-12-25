const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the smallest total walking.
function bestTableCost(x, y, w) {
  let low = 10001, high = -10001;
  for (const a of x) {
    low = Math.min(low, a);
    high = Math.max(high, a);
  }
  const cost = (p) => {
    let total = 0;
    for (let i = 0; i < x.length; i++) total += w[i] * Math.sqrt((p - x[i]) * (p - x[i]) + y[i] * y[i]);
    return total;
  };
  for (let it = 0; it < 90; it++) {
    const third = (high - low) / 3;
    const left = low + third, right = high - third;
    if (cost(left) < cost(right)) high = right;
    else low = left;
  }
  return cost(low);
}

const n = data[0];
const x = [], y = [], w = [];
for (let i = 0; i < n; i++) {
  x.push(data[1 + 3 * i]);
  y.push(data[2 + 3 * i]);
  w.push(data[3 + 3 * i]);
}
console.log(bestTableCost(x, y, w).toFixed(9));
