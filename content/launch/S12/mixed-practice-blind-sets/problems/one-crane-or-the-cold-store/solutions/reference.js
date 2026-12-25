const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// boats is a list of [t, d, p]. Return the smallest total.
function leastLoss(boats) {
  const order = boats.slice().sort((a, b) => a[0] * b[1] - b[0] * a[1]);
  const total = order.reduce((sum, boat) => sum + boat[0], 0);
  const best = new Array(total + 1).fill(Infinity);
  best[0] = 0;
  let reach = 0;
  for (const [t, d, p] of order) {
    reach += t;
    for (let used = reach; used >= 0; used--) {
      const keep = used >= t ? best[used - t] + d * used : Infinity;
      best[used] = Math.min(best[used] + p, keep);
    }
  }
  return Math.min(...best);
}

const n = data[0];
const boats = [];
for (let i = 0; i < n; i++) boats.push(data.slice(1 + 3 * i, 4 + 3 * i));
console.log(leastLoss(boats));
