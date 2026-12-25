const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// x[i] is the place and w[i] the urgency of village i. Return the smallest score.
function bestCost(n, k, x, w) {
  let lo = x[0];
  let hi = x[0];
  for (const place of x) {
    lo = Math.min(lo, place);
    hi = Math.max(hi, place);
  }
  const risk = new Float64Array(n);
  const score = (p) => {
    for (let i = 0; i < n; i++) risk[i] = w[i] * Math.abs(x[i] - p);
    risk.sort();
    let sum = 0;
    for (let i = n - k; i < n; i++) sum += risk[i];
    return sum;
  };
  for (let step = 0; step < 70; step++) {
    const third = (hi - lo) / 3;
    const left = lo + third;
    const right = hi - third;
    if (score(left) < score(right)) hi = right;
    else lo = left;
  }
  return score(lo);
}

const [n, k] = data;
const x = [];
const w = [];
for (let i = 0; i < n; i++) {
  x.push(data[2 + 2 * i]);
  w.push(data[3 + 2 * i]);
}
console.log(bestCost(n, k, x, w).toFixed(9));
