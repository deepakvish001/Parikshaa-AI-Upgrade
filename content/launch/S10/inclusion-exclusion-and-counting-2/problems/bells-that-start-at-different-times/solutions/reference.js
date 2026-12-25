const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function common(a, b) {
  while (b) [a, b] = [b, a % b];
  return a;
}
function ringingSeconds(T, start, period) {
  const sets = [[0, 1, -1]];
  let total = 0;
  for (let i = 0; i < start.length; i++) {
    const s = start[i];
    const p = period[i];
    const before = sets.length;
    for (let j = 0; j < before; j++) {
      let [first, step, sign] = sets[j];
      if (s > first) first += Math.ceil((s - first) / step) * step;
      let tries = 0;
      while (tries < p && first <= T && (first - s) % p !== 0) {
        first += step;
        tries++;
      }
      if (tries === p || first > T) continue;
      const both = Math.min((step / common(step, p)) * p, T + 1);
      total -= sign * (Math.floor((T - first) / both) + 1);
      sets.push([first, both, -sign]);
    }
  }
  return total;
}

const k = data[0];
const start = [];
const period = [];
for (let i = 0; i < k; i++) {
  start.push(data[2 + 2 * i]);
  period.push(data[3 + 2 * i]);
}
console.log(String(ringingSeconds(data[1], start, period)));
