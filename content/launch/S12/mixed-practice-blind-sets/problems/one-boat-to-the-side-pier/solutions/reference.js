const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the smallest total loss with at most one boat on the side crane.
function leastLoss(d, t, w) {
  const boats = t.map((v, i) => [v, w[i]]).sort((p, q) => p[0] * q[1] - q[0] * p[1]);
  let later = 0;
  for (const v of w) later += v;
  let clock = 0, total = 0, best = 0;
  for (const [need, rate] of boats) {
    clock += need;
    later -= rate;
    total += rate * clock;
    const gain = rate * clock + need * later - rate * (need + d);
    if (gain > best) best = gain;
  }
  return total - best;
}

const n = data[0];
const t = [], w = [];
for (let i = 0; i < n; i++) {
  t.push(data[2 + 2 * i]);
  w.push(data[3 + 2 * i]);
}
console.log(String(leastLoss(data[1], t, w)));
