const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// s is a string of 1 to 18 digits, maybe with leading zeros, like "000250".
// Return "<number> <number times 2>" with no leading zeros, like "250 500".
// A string of only zeros is the number 0. Use BigInt: a plain Number rounds 18 digits.
function cleanAndDouble(s) {
  // TODO: your code here
  return "";
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) out.push(cleanAndDouble(data[1 + k]));
process.stdout.write(out.join("\n") + "\n");
