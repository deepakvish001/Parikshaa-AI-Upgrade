const line = require("fs").readFileSync(0, "utf8").split("\n")[0];
const tokens = line.split(" ").filter((s) => s.length > 0);
// One optional sign, then at least 1 digit, and nothing else.
const isInteger = (tok) => /^[+-]?[0-9]+$/.test(tok);
let count = 0;
// The total can pass 2^53 in the worst case, so it is a BigInt.
let total = 0n;
for (const tok of tokens) {
  if (isInteger(tok)) {
    count++;
    total += BigInt(tok);
  }
}
process.stdout.write(count + " " + total.toString() + "\n");
