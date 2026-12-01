const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
// n can be 10^18, beyond 2^53, so a Number would lose digits: use BigInt (8n is the BigInt eight)
let n = BigInt(data[0]);
let p = 1n;
while (p <= n / 8n) {
    p = p * 8n;
}
while (p > 0n) {
    const d = n / p;
    process.stdout.write(d.toString());
    n = n % p;
    p = p / 8n;
}
process.stdout.write("\n");
