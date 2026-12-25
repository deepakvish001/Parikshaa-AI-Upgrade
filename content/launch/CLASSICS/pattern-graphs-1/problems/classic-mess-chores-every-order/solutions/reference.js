const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// rules is an array of [a, b]: a before b. Return the orders in dictionary order.
function allOrders(n, rules) {
  const before = new Array(n).fill(0);
  for (const [a, b] of rules) before[b - 1] |= 1 << (a - 1);
  const free = (i, used) => !((used >> i) & 1) && (before[i] & used) === before[i];
  let done = 0;
  while (true) {
    let ready = 0;
    for (let i = 0; i < n; i++) if (free(i, done)) ready |= 1 << i;
    if (!ready) break;
    done |= ready;
  }
  const orders = [];
  if (done !== (1 << n) - 1) return orders;
  const order = [];
  const extend = (used) => {
    if (order.length === n) {
      orders.push(order.slice());
      return;
    }
    for (let i = 0; i < n; i++) {
      if (free(i, used)) {
        order.push(i + 1);
        extend(used | (1 << i));
        order.pop();
      }
    }
  };
  extend(0);
  return orders;
}

const n = data[0];
const rules = [];
for (let i = 0; i < data[1]; i++) rules.push([data[2 + 2 * i], data[3 + 2 * i]]);
const orders = allOrders(n, rules);
console.log(orders.length ? orders.map((order) => order.join(" ")).join("\n") : "NONE");
