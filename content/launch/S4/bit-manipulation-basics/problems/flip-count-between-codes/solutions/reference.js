const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const q = Number(data[0]);
const out = [];
for (let k = 0; k < q; k++) {
  // a and b can be up to 2^63 - 1, past the exact range of a Number (2^53), so use BigInt.
  const a = BigInt(data[1 + 2 * k]), b = BigInt(data[2 + 2 * k]);
  const x = a ^ b; // a 1 exactly where a and b differ
  const xb = x.toString(2);
  let d = 0;
  for (const c of xb) if (c === "1") d++;
  // x & -x keeps the lowest 1 of x; its binary text is a 1 followed by j zeros.
  const j = x === 0n ? -1 : (x & -x).toString(2).length - 1;
  out.push(d + " " + j);
}
process.stdout.write(out.join("\n") + "\n");
