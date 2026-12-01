const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return one line with every divisor of n in increasing order, separated by spaces.
// Loop 1: i goes up while i * i <= n. Loop 2: i comes back down and adds n / i.
function printDivisors(n) {
  // TODO: your code here
  return "0";
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) out.push(printDivisors(Number(data[1 + k])));
process.stdout.write(out.join("\n") + "\n");
