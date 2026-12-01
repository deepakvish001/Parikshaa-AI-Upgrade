const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Add price * qty of every line. The total can pass 2^53, so it is a BigInt.
function billTotal(bill) {
  let total = 0n;
  for (let i = 0; i < bill.length; i++) total += BigInt(bill[i].price) * BigInt(bill[i].qty);
  return total;
}

// Keep the index of the line with the biggest price * qty. Strict > keeps the first one on a tie.
// One line cost is at most 10^12, which a Number holds exactly.
function biggestLineIndex(bill) {
  let best = 0;
  for (let i = 1; i < bill.length; i++) {
    if (bill[i].price * bill[i].qty > bill[best].price * bill[best].qty) best = i;
  }
  return best;
}

const n = Number(data[0]);
const bill = [];
for (let i = 0; i < n; i++) {
  bill.push({ name: data[1 + 3 * i], price: Number(data[2 + 3 * i]), qty: Number(data[3 + 3 * i]) });
}
const total = billTotal(bill);
const b = biggestLineIndex(bill);
process.stdout.write(String(total) + "\n" + bill[b].name + "\n");
