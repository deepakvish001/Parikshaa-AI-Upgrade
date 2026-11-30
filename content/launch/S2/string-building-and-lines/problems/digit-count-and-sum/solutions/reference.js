const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Write n as text: the length is the digit count, and each character is one digit.
// n is a BigInt, because a plain Number cannot hold every value up to 10^18 exactly.
function digitInfo(n) {
  const s = n.toString();
  let total = 0;
  for (const ch of s) total += ch.charCodeAt(0) - 48;
  return s.length + " " + total;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) out.push(digitInfo(BigInt(data[1 + k])));
process.stdout.write(out.join("\n") + "\n");
