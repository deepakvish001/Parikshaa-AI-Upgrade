const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestEarning(n, L, need, pay) {
  const best = new Array(L + 1).fill(0);
  for (let i = 0; i < n; i++) {
    for (let x = need[i]; x <= L; x++) {
      best[x] = Math.max(best[x], best[x - need[i]] + pay[i]);
    }
  }
  return best[L];
}

const n = data[0], L = data[1];
const need = [], pay = [];
for (let i = 0; i < n; i++) {
  need.push(data[2 + 2 * i]);
  pay.push(data[3 + 2 * i]);
}
console.log(bestEarning(n, L, need, pay));
