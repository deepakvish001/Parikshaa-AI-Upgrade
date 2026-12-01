// Exchange argument: order i should come before order j when t[i] * w[j] < t[j] * w[i], that is,
// when t[i] / w[i] is smaller. Compare with cross products, never with divisions.
// The total can reach 10^16, above 2^53, so the sum is kept in a BigInt; each step w * clock is at
// most 1000 * 10^8 = 10^11, which is exact as a plain number.
function leastFine(t, w) {
    const n = t.length;
    const order = Array.from({ length: n }, (_, i) => i);
    order.sort((i, j) => t[i] * w[j] - t[j] * w[i]);
    let clock = 0;
    let total = 0n;
    for (const i of order) {
        clock += t[i];
        total += BigInt(w[i] * clock);
    }
    return total;
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length).map(Number);
const n = data[0];
const t = data.slice(1, 1 + n), w = data.slice(1 + n, 1 + 2 * n);
console.log(leastFine(t, w).toString());
