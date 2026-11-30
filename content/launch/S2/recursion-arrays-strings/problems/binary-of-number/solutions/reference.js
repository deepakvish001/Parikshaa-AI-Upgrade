const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// n can be up to 10^18, more than 2^53, so it is a BigInt (exact) and not a Number.
function toBinary(n, bits) {
  // Recursive case first: the bits of n / 2 come before the last bit.
  if (n >= 2n) toBinary(n / 2n, bits);
  // Print after the call: the deepest call (the first bit) adds its digit first.
  bits.push(String(n % 2n));
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const n = BigInt(data[1 + k]);
  const bits = [];
  toBinary(n, bits);
  out.push(bits.join(""));
}
process.stdout.write(out.join("\n") + "\n");
