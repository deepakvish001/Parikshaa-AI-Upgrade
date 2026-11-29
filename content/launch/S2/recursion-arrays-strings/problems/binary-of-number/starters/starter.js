const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// n is a BigInt (it can be up to 10^18): use 2n, n / 2n and n % 2n.
// Push the binary digits of n into bits, as strings "0" / "1", using recursion.
// First the bits of n / 2n (only if n >= 2n), then the last bit n % 2n: push it AFTER the call.
// 0n must give "0".
function toBinary(n, bits) {
  // TODO: your code here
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
