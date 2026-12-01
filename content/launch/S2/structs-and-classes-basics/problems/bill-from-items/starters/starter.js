const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the sum of price * qty over every line of the bill.
// The total can pass 2^53, so build it as a BigInt: BigInt(price) * BigInt(qty).
function billTotal(bill) {
  // TODO: your code here
  return 0n;
}

// Return the index of the line with the biggest price * qty.
// On a tie, return the index of the first such line.
function biggestLineIndex(bill) {
  // TODO: your code here
  return 0;
}

const n = Number(data[0]);
const bill = [];
for (let i = 0; i < n; i++) {
  bill.push({ name: data[1 + 3 * i], price: Number(data[2 + 3 * i]), qty: Number(data[3 + 3 * i]) });
}
const total = billTotal(bill);
const b = biggestLineIndex(bill);
process.stdout.write(String(total) + "\n" + bill[b].name + "\n");
