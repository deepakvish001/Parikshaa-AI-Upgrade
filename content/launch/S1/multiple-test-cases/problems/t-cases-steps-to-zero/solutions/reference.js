// n, k and the answer go up to about 10^18, more than 2^53: use BigInt.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);
const out = [];
for (let i = 0; i < t; i++) {
    let n = BigInt(data[1 + 2 * i]);
    const k = BigInt(data[2 + 2 * i]);
    let steps = 0n;
    while (n > 0n) {
        const r = n % k;
        steps += r;
        n -= r;
        if (n > 0n) {
            n /= k;
            steps += 1n;
        }
    }
    out.push(steps.toString());
}
console.log(out.join("\n"));
