const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
let pos = 0;

// Turn a day number into its name: 0 is Monday, 6 is Sunday.
function dayName(d) {
  if (d === 0) return "Monday";
  if (d === 1) return "Tuesday";
  if (d === 2) return "Wednesday";
  if (d === 3) return "Thursday";
  if (d === 4) return "Friday";
  if (d === 5) return "Saturday";
  return "Sunday";
}

// Every 7 days the week comes back to the same day, so only k % 7 matters.
// k can be up to 10^18, more than a JavaScript number holds exactly, so k is a BigInt.
function dayAfter(d, k) {
  const step = Number(k % 7n);
  const target = (d + step) % 7;
  return target;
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
