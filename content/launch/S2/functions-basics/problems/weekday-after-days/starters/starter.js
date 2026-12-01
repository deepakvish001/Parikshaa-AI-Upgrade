const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
let pos = 0;

// Return the name of day number d: 0 is "Monday", 1 is "Tuesday", ..., 6 is "Sunday".
function dayName(d) {
  // TODO: your code here
  return "";
}

// Return the day number (0 to 6) that comes k days after day d.
// k is a BigInt (write 7n for the number 7), because it can be up to 10^18.
function dayAfter(d, k) {
  // TODO: your code here
  return 0;
}

// One test case: read today's day number and k, print the name of the day after k days.
function solve(out) {
  const d = Number(data[pos++]);
  const k = BigInt(data[pos++]);
  out.push(dayName(dayAfter(d, k)));
}

const t = Number(data[pos++]);
const out = [];
for (let i = 0; i < t; i++) {
  solve(out);
}
process.stdout.write(out.join("\n") + "\n");
