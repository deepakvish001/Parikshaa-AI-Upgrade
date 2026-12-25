const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

const MOD = 1000000007n;

function upTo(n) {
  let total = 0n;
  let power = 2n;
  for (let level = 2n; power / 2n < n; level++) {
    const first = power / 2n + 1n;
    const last = power < n ? power : n;
    const count = last - first + 1n;
    total += level * (((first + last) * count) / 2n) - power * count;
    power *= 2n;
  }
  return total % MOD;
}

// Return (E(l) + ... + E(r)) modulo 1000000007. l and r are BigInt.
function totalMinutes(l, r) {
  return (upTo(r) - upTo(l - 1n) + MOD) % MOD;
}

const out = [];
for (let i = 0; i < Number(data[0]); i++) {
  out.push(String(totalMinutes(BigInt(data[1 + 2 * i]), BigInt(data[2 + 2 * i]))));
}
console.log(out.join("\n"));
