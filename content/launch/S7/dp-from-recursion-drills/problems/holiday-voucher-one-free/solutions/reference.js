const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestJoy(n, b, v, cost, joy) {
  const plain = new Int32Array(b + 1);
  const used = new Int32Array(b + 1);
  for (let i = 0; i < n; i++) {
    const c = cost[i], j = joy[i];
    for (let money = b; money >= 0; money--) {
      let top = used[money];
      if (c <= v) top = Math.max(top, plain[money] + j);
      if (c <= money) {
        top = Math.max(top, used[money - c] + j);
        plain[money] = Math.max(plain[money], plain[money - c] + j);
      }
      used[money] = top;
    }
  }
  return Math.max(plain[b], used[b]);
}

const cost = [], joy = [];
for (let i = 0; i < data[0]; i++) {
  cost.push(data[3 + 2 * i]);
  joy.push(data[4 + 2 * i]);
}
console.log(bestJoy(data[0], data[1], data[2], cost, joy));
