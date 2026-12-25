const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// p: the gaps of the athletes. Return [day, number of athletes] for days 1..d.
function busiestDay(n, d, p) {
  const same = new Int32Array(d + 1);
  const here = new Int32Array(d + 1);
  for (const g of p) if (g <= d) same[g]++;
  for (let g = 1; g <= d; g++) {
    if (same[g] === 0) continue;
    for (let day = g; day <= d; day += g) here[day] += same[g];
  }
  let best = 1;
  for (let day = 2; day <= d; day++) if (here[day] > here[best]) best = day;
  return [best, here[best]];
}

const n = data[0];
const d = data[1];
console.log(busiestDay(n, d, data.slice(2, 2 + n)).join(" "));
