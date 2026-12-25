const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function upto(n, p) {
  let total = 0n;
  for (let q = p; q <= n; q *= p) {
    const full = n / q, rest = n % q;
    total += q * ((full * (full - 1n)) / 2n) + full * (rest + 1n);
  }
  return total;
}

// a, b and p are BigInt. Return a BigInt.
function splitCount(a, b, p) {
  return upto(b, p) - upto(a - 1n, p);
}

const out = [];
for (let t = 0; t < Number(data[0]); t++) {
  out.push(String(splitCount(BigInt(data[3 * t + 1]), BigInt(data[3 * t + 2]), BigInt(data[3 * t + 3]))));
}
console.log(out.join("\n"));
