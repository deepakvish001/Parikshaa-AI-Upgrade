const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The fixed 50, then each slab charges only the units that fall inside it.
// The biggest bill is about 8 * 10^9, well inside the exact range of a JS number.
function billFor(u) {
  let bill = 50;
  bill += 3 * Math.min(u, 100);
  if (u > 100) bill += 5 * (Math.min(u, 300) - 100);
  if (u > 300) bill += 8 * (u - 300);
  return bill;
}

function allBills(units) {
  const n = units.length;
  const bills = new Array(n).fill(0);
  for (let i = 0; i < n; i++) bills[i] = billFor(units[i]);
  return bills;
}

const n = Number(data[0]);
const units = new Array(n);
for (let i = 0; i < n; i++) units[i] = Number(data[1 + i]);
const bills = allBills(units);
process.stdout.write(bills.join(" ") + "\n");
