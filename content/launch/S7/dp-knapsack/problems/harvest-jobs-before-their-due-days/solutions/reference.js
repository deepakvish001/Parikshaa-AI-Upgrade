const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestPay(n, days, due, pay) {
  const order = [...Array(n).keys()].sort((a, b) => due[a] - due[b]);
  const best = new Array(Math.max(...due) + 1).fill(0);
  for (const i of order) {
    for (let t = due[i]; t >= days[i]; t--) {
      best[t] = Math.max(best[t], best[t - days[i]] + pay[i]);
    }
  }
  return Math.max(...best);
}

const n = data[0];
const days = [], due = [], pay = [];
for (let i = 0; i < n; i++) {
  days.push(data[1 + 3 * i]);
  due.push(data[2 + 3 * i]);
  pay.push(data[3 + 3 * i]);
}
console.log(bestPay(n, days, due, pay));
