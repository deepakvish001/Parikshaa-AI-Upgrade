const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Add the last digit, then drop it, until no digits are left.
// A ticket can be up to 10^18, more than Number holds exactly (2^53), so n is a BigInt.
function digitSum(n) {
  let total = 0;
  while (n > 0n) {
    total += Number(n % 10n);
    n /= 10n;
  }
  return total;
}

const t = Number(data[0]);
const out = [];
let pos = 1;
for (let k = 0; k < t; k++) {
  const a = BigInt(data[pos]), b = BigInt(data[pos + 1]);
  pos += 2;
  const sa = digitSum(a), sb = digitSum(b);
  if (sa > sb) out.push("FIRST");
  else if (sa < sb) out.push("SECOND");
  else out.push("EQUAL");
}
process.stdout.write(out.join("\n") + "\n");
