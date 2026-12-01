const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

let n = 0;
let vals = [];
let leftCopies = [];
const path = [];
let firstOrder = null;
let countAll = 0;

function build(balance) {
  if (path.length === n) {
    countAll++;
    if (firstOrder === null) firstOrder = path.slice();
    return;
  }
  for (let j = 0; j < vals.length; j++) {
    if (leftCopies[j] === 0) continue;
    const v = vals[j];
    if (balance + v < 0) continue; // the box would be short
    leftCopies[j]--;
    path.push(v);
    build(balance + v);
    path.pop();
    leftCopies[j]++;
  }
}

// Group equal amounts: vals in increasing order, leftCopies[j] = copies of vals[j] not placed yet.
function countOrders(a, c) {
  n = a.length;
  vals = Array.from(new Set(a)).sort((x, y) => x - y);
  leftCopies = vals.map((v) => a.filter((u) => u === v).length);
  build(c);
  return countAll;
}

const len = Number(data[0]);
const c = Number(data[1]);
const a = [];
for (let i = 0; i < len; i++) a.push(Number(data[2 + i]));
const count = countOrders(a, c);
let out = count + "\n";
if (count > 0) out += firstOrder.join(" ") + "\n";
process.stdout.write(out);
