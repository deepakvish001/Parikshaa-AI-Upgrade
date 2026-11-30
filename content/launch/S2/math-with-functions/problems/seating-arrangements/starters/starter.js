const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return n! = 1 * 2 * ... * n as a BigInt. Remember that 0! = 1.
// 20! is past the exact range of a JS number, so multiply BigInt values: result *= BigInt(i).
function factorial(n) {
  // TODO: your code here
  return 0n;
}

const t = Number(data[0]);
const out = [];
for (let k = 1; k <= t; k++) {
  out.push(factorial(Number(data[k])).toString());
}
process.stdout.write(out.join("\n") + "\n");
