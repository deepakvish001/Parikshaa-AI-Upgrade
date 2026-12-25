const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// cost[i] is the price of a support at metre i, 1 <= i < n. Return [cost, spans].
function buildBridge(n, low, high, cost) {
  const money = new Array(n + 1).fill(-1);
  const spans = new Array(n + 1).fill(0);
  money[0] = 0;
  const q = new Int32Array(n + 1);
  let head = 0;
  let tail = 0;
  for (let i = low; i <= n; i++) {
    const j = i - low;
    if (money[j] >= 0) {
      while (tail > head && (money[q[tail - 1]] > money[j] || (money[q[tail - 1]] === money[j] && spans[q[tail - 1]] >= spans[j]))) tail--;
      q[tail++] = j;
    }
    while (head < tail && q[head] < i - high) head++;
    if (head < tail) {
      money[i] = money[q[head]] + (i < n ? cost[i] : 0);
      spans[i] = spans[q[head]] + 1;
    }
  }
  return [money[n], spans[n]];
}

const [money, spans] = buildBridge(data[0], data[1], data[2], [0, ...data.slice(3)]);
console.log(money < 0 ? "-1" : money + " " + spans);
