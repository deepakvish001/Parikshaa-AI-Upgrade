const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return "<how many digits n has> <the sum of its digits>", like "4 10" for 2026.
// 0 has one digit. n is a BigInt (a plain Number cannot hold every value up to 10^18);
// n.toString() writes it as text.
function digitInfo(n) {
  // TODO: your code here
  return "";
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) out.push(digitInfo(BigInt(data[1 + k])));
process.stdout.write(out.join("\n") + "\n");
