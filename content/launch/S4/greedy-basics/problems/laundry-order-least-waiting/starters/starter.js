const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const t = [], w = [];
for (let i = 0; i < n; i++) {
  t.push(data[1 + 2 * i]);
  w.push(data[2 + 2 * i]);
}
const order = Array.from({ length: n }, (_, i) => i);
let total = 0n;
// TODO: choose the order with the least total waiting and add up the total
process.stdout.write(total.toString() + "\n" + order.map((j) => j + 1).join(" ") + "\n");
