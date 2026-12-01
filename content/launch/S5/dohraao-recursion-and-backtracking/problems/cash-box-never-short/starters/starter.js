const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

let firstOrder = null; // fill it with the first good list in dictionary order

// Return the number of different lists of amounts that never make the box short.
function countOrders(a, c) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
const len = Number(data[0]);
const c = Number(data[1]);
const a = [];
for (let i = 0; i < len; i++) a.push(Number(data[2 + i]));
const count = countOrders(a, c);
let out = count + "\n";
if (count > 0) out += firstOrder.join(" ") + "\n";
process.stdout.write(out);
