// The total can reach about 2.5 * 10^15, above 2^53 = 9 * 10^15 only by a small margin, so to stay
// safe the regret of each merge step is added to a BigInt. Every single step value stays below 2^53.
function sortCount(a, tmp, lo, hi) {
    if (hi - lo <= 1) return 0n;
    const mid = lo + ((hi - lo) >> 1);
    let tot = sortCount(a, tmp, lo, mid) + sortCount(a, tmp, mid, hi);
    let ls = 0; // sum of the left values not yet moved to the output (at most 10^5 * 10^6 = 10^11)
    for (let k = lo; k < mid; k++) ls += a[k];
    let i = lo, k = lo;
    for (let j = mid; j < hi; j++) {
        const r = a[j];
        while (i < mid && a[i] <= r) {
            ls -= a[i];
            tmp[k++] = a[i++];
        }
        // a[i..mid) are all bigger than r: each pair regrets a[x] - r (this step is below 10^11)
        tot += BigInt(ls - (mid - i) * r);
        tmp[k++] = r;
    }
    while (i < mid) tmp[k++] = a[i++];
    for (let x = lo; x < hi; x++) a[x] = tmp[x];
    return tot;
}

function totalRegret(p) {
    const a = p.slice();
    return sortCount(a, new Array(a.length), 0, a.length);
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length);
const n = Number(data[0]);
const p = [];
for (let i = 0; i < n; i++) p.push(Number(data[1 + i]));
console.log(totalRegret(p).toString());
