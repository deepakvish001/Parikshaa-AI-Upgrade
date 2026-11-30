const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
// n can be 10^18, beyond 2^53, so a Number would lose digits: use BigInt (2n is the BigInt two)
let n = BigInt(data[0]);
let p = 1n;
while (p <= n / 2n) {
    p = p * 2n;
}
while (p > 0n) {
    const d = n / p;
    process.stdout.write(d.toString());
    n = n % p;
    p = p / 2n;
}
process.stdout.write("\n");
