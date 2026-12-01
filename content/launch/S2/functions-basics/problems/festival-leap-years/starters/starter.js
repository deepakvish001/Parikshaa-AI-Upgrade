const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return true if y is a leap year, else false.
// Divisible by 4, except centuries, except multiples of 400.
function isLeap(y) {
  // TODO: your code here
  return false;
}

const t = Number(data[0]);
const out = [];
for (let k = 1; k <= t; k++) {
  out.push(isLeap(Number(data[k])) ? "YES" : "NO");
}
process.stdout.write(out.join("\n") + "\n");
