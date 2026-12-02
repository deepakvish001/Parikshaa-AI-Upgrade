const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
// a and b go up to 10^18, past 2^53, and base * base can reach 10^18, so we use BigInt.
const q = Number(data[0]);
const out = [];
for (let i = 0; i < q; i++) {
  const a = BigInt(data[1 + 3 * i]);
  let e = BigInt(data[2 + 3 * i]);
  const k = Number(data[3 + 3 * i]);
  const m = 10n ** BigInt(k); // the last k digits are x % 10^k
  let base = a % m;
  let result = 1n % m; // x^0 = 1, and 0^0 = 1 by the statement
  while (e > 0n) {
    if (e & 1n) result = (result * base) % m;
    base = (base * base) % m;
    e >>= 1n;
  }
  out.push(result.toString().padStart(k, "0"));
}
process.stdout.write(out.join("\n") + "\n");
