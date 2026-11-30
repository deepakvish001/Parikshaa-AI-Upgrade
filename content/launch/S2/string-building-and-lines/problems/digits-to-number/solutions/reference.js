const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// BigInt reads all 18 digits exactly (a plain Number would round them) and drops the leading zeros.
function cleanAndDouble(s) {
  const value = BigInt(s);
  const doubled = value * 2n;
  return value.toString() + " " + doubled.toString();
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) out.push(cleanAndDouble(data[1 + k]));
process.stdout.write(out.join("\n") + "\n");
