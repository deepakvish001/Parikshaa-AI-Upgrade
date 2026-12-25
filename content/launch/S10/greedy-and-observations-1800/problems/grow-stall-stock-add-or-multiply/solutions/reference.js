const d = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function cheapestStock(m, k, C, a) {
  const left = a.slice();
  let paid = 0;
  let best = Infinity;
  let orders = 0;
  while (true) {
    let total = paid + orders * C;
    let top = 0;
    for (const x of left) {
      total += Math.ceil(x / k);
      top = Math.max(top, x);
    }
    best = Math.min(best, total);
    if (top === 0) return best;
    for (let i = 0; i < left.length; i++) {
      paid += Math.ceil((left[i] % m) / k);
      left[i] = Math.floor(left[i] / m);
    }
    orders++;
  }
}

console.log(String(cheapestStock(d[1], d[2], d[3], d.slice(4))));
