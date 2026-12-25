const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// negative when block a should be done before block b
function before(a, b) {
  const gainA = a[1] >= 0, gainB = b[1] >= 0;
  if (gainA !== gainB) return gainA ? -1 : 1;
  if (gainA) return a[0] - b[0];
  return b[0] + b[1] - (a[0] + a[1]);
}

// queues[i] is the list of [c, r] orders of counter i. Return the smallest starting amount.
function minCash(queues) {
  const blocks = [];
  for (const orders of queues) {
    const stack = [];
    for (const [c, r] of orders) {
      let block = [c, r - c];
      while (stack.length && before(block, stack[stack.length - 1]) < 0) {
        const first = stack.pop();
        block = [Math.max(first[0], block[0] - first[1]), first[1] + block[1]];
      }
      stack.push(block);
    }
    for (const block of stack) blocks.push(block);
  }
  blocks.sort(before);
  let start = 0, change = 0;
  for (const [need, net] of blocks) {
    start = Math.max(start, need - change);
    change += net;
  }
  return start;
}

let at = 1;
const queues = [];
for (let i = 0; i < data[0]; i++) {
  const t = data[at++];
  const orders = [];
  for (let j = 0; j < t; j++, at += 2) orders.push([data[at], data[at + 1]]);
  queues.push(orders);
}
console.log(minCash(queues));
