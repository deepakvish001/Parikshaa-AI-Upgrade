const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestJoy(n, B, cost, joy) {
  const best = new Array(B + 1).fill(-Infinity);
  best[0] = 0;
  for (let i = 0; i < n; i++) {
    for (let spent = B; spent >= cost[i]; spent--) {
      best[spent] = Math.max(best[spent], best[spent - cost[i]] + joy[i]);
    }
  }
  return best[B] >= 0 ? best[B] : -1;
}

const n = data[0], B = data[1];
const cost = [], joy = [];
for (let i = 0; i < n; i++) {
  cost.push(data[2 + 2 * i]);
  joy.push(data[3 + 2 * i]);
}
console.log(bestJoy(n, B, cost, joy));
