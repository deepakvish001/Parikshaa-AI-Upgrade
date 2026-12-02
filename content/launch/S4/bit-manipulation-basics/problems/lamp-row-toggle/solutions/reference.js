const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
// x can be up to 2^63 - 1, past the exact range of a JavaScript number (2^53), so use BigInt.
let x = BigInt(data[0]);
const q = Number(data[1]);
const out = [];
for (let t = 0; t < q; t++) {
  const op = data[2 + 2 * t];
  const mask = 1n << BigInt(data[3 + 2 * t]);
  if (op === "set") x |= mask;
  else if (op === "clear") x &= ~mask;
  else x ^= mask;
  out.push(x.toString());
}
process.stdout.write(out.join("\n") + "\n");
