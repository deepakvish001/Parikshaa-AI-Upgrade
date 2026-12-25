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
  // TODO: your code here
  return [0, 0];
}

let width = 0;
while ((total - 1) >> width) width++;
limitCalls = 2 * width - 1;
// solve and print
