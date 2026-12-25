const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// half[0..n-1]; orders[i] = [l, r], positions from 1. Return q answers.
function claspCounts(n, half, q, orders) {
  const width = Math.max(1, Math.floor(n / Math.sqrt(q)));
  const order = [...orders.keys()].sort((a, b) => {
    const x = Math.floor(orders[a][0] / width);
    const y = Math.floor(orders[b][0] / width);
    if (x !== y) return x - y;
    return x & 1 ? orders[b][1] - orders[a][1] : orders[a][1] - orders[b][1];
  });
  const have = new Int32Array(2 * n + 1);
  const answers = new Array(q);
  let left = 0;
  let right = 0;
  let made = 0;
  const add = (x) => {
    if (have[n + x] < have[n - x]) made++;
    have[n + x]++;
  };
  const drop = (x) => {
    have[n + x]--;
    if (have[n + x] < have[n - x]) made--;
  };
  for (const i of order) {
    const l = orders[i][0] - 1;
    const r = orders[i][1];
    while (right < r) add(half[right++]);
    while (left > l) add(half[--left]);
    while (right > r) drop(half[--right]);
    while (left < l) drop(half[left++]);
    answers[i] = made;
  }
  return answers;
}

const [n, q] = data;
const half = data.slice(2, 2 + n);
const orders = [];
for (let i = 0; i < q; i++) orders.push([data[2 + n + 2 * i], data[3 + n + 2 * i]]);
console.log(claspCounts(n, half, q, orders).join("\n"));
