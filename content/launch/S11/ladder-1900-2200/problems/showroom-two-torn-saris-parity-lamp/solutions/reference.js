const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const [total, hiddenA, hiddenB] = data;
let limitCalls = 0;
let used = 0;

function ask(items) {
  if (++used > limitCalls) {
    console.log("Too many questions");
    process.exit(0);
  }
  let c = 0;
  for (const v of items) if (v === hiddenA || v === hiddenB) c++;
  return c % 2;
}

// Use ask(list) and return the two torn saris, smaller first.
function findTorn(n) {
  let bits = 0;
  while ((n - 1) >> bits) bits++;
  let x = 0;
  for (let j = 0; j < bits; j++) {
    const items = [];
    for (let v = 1; v <= n; v++) if (((v - 1) >> j) & 1) items.push(v);
    if (ask(items)) x |= 1 << j;
  }
  let high = 0;
  while (x >> (high + 1)) high++;
  let first = 0;
  for (let j = 0; j < bits; j++) {
    if (j === high) continue;
    const half = [];
    for (let v = 1; v <= n; v++) if (!(((v - 1) >> high) & 1) && ((v - 1) >> j) & 1) half.push(v);
    if (ask(half)) first |= 1 << j;
  }
  return [first + 1, (first ^ x) + 1];
}

let width = 0;
while ((total - 1) >> width) width++;
limitCalls = 2 * width - 1;
console.log(findTorn(total).join(" "));
