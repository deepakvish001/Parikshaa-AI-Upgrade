const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the sum of the digits of n. Example: digitSum(381n) = 3 + 8 + 1 = 12.
// n can be up to 10^18, more than Number holds exactly, so n is a BigInt (use 10n, 0n).
function digitSum(n) {
  // TODO: your code here
  return 0;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const a = BigInt(data[1 + 2 * k]), b = BigInt(data[2 + 2 * k]);
  const sa = digitSum(a), sb = digitSum(b);
  if (sa > sb) out.push("FIRST");
  else if (sa < sb) out.push("SECOND");
  else out.push("EQUAL");
}
process.stdout.write(out.join("\n") + "\n");
