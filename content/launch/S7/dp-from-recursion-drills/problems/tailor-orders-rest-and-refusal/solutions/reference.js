const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestBalance(pay, penalty, rest) {
  const n = pay.length;
  const best = new Array(n + 1).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    const take = pay[i] + best[Math.min(n, i + rest[i] + 1)];
    best[i] = Math.max(take, best[i + 1] - penalty[i]);
  }
  return best[0];
}

const n = data[0];
const pay = [];
const penalty = [];
const rest = [];
for (let i = 0; i < n; i++) {
  pay.push(data[1 + 3 * i]);
  penalty.push(data[2 + 3 * i]);
  rest.push(data[3 + 3 * i]);
}
console.log(bestBalance(pay, penalty, rest));
