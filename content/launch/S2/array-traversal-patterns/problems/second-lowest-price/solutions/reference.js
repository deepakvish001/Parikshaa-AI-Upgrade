const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const NO_PRICE = Infinity; // bigger than every real price

// first: the lowest price so far. second: the lowest price strictly above first.
function secondLowest(a) {
  let first = NO_PRICE;
  let second = NO_PRICE;
  for (let i = 0; i < a.length; i++) {
    const x = a[i];
    if (x < first) {
      second = first;
      first = x;
    } else if (x > first && x < second) {
      second = x;
    }
  }
  if (second === NO_PRICE) return -1;
  return second;
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
const answer = secondLowest(a);
process.stdout.write((answer === -1 ? "NONE" : String(answer)) + "\n");
