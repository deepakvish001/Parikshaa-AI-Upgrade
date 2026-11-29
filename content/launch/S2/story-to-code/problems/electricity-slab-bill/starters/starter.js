const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the bill for u units: 50 fixed, units 1-100 at 3, 101-300 at 5, the rest at 8.
function billFor(u) {
  // TODO: your code here
  return 0;
}

// Return the bill of every meter, in the same order.
function allBills(units) {
  const n = units.length;
  const bills = new Array(n).fill(0);
  // TODO: your code here
  return bills;
}

const n = Number(data[0]);
const units = new Array(n);
for (let i = 0; i < n; i++) units[i] = Number(data[1 + i]);
const bills = allBills(units);
process.stdout.write(bills.join(" ") + "\n");
