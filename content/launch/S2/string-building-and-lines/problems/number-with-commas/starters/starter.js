const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((w) => w !== "");

// Return x (a BigInt) with a comma before every group of 3 digits, counted from the right:
// 1234567n gives "1,234,567" and -1000n gives "-1,000". Start from the digits of x.toString().
function withCommas(x) {
  // TODO: your code here
  return "";
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  out.push(withCommas(BigInt(data[1 + k])));
}
process.stdout.write(out.join("\n") + "\n");
