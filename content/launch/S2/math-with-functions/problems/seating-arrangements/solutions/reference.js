const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// 0! = 1 and 1! = 1: for n = 0 or 1 the loop never runs and result stays 1.
// 20! is past the exact range of a JS number, so the result is a BigInt.
function factorial(n) {
  let result = 1n;
  for (let i = 2; i <= n; i++) result *= BigInt(i);
  return result;
}

const t = Number(data[0]);
const out = [];
for (let k = 1; k <= t; k++) {
  out.push(factorial(Number(data[k])).toString());
}
process.stdout.write(out.join("\n") + "\n");
