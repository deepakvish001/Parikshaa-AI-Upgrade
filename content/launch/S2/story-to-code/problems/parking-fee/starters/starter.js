const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// enter[i] and leave[i] are "HH:MM" strings for car i.
// Return the fee of every car, in the same order.
function parkingFees(enter, leave) {
  const n = enter.length;
  const fees = new Array(n).fill(0);
  // TODO: your code here
  return fees;
}

const n = Number(data[0]);
const enter = data.slice(1, 1 + n);
const leave = data.slice(1 + n, 1 + 2 * n);
const fees = parkingFees(enter, leave);
process.stdout.write(fees.join(" ") + "\n");
