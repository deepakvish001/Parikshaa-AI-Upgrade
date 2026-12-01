const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const a = data.slice(1, 1 + n);
// Totals reach 2 * 10^14, below 2^53, so plain numbers stay exact.

// Can every sack end with at most x kilos? Walk from the back wall to the door.
function canLevel(x) {
    let carry = 0;   // kilos that must be poured from sack i into sack i - 1
    for (let i = n - 1; i >= 1; i--) {
        const v = a[i] + carry;
        carry = v > x ? v - x : 0;
    }
    return a[0] + carry <= x;
}

let lo = 0, hi = 0;
for (const v of a) if (v > hi) hi = v;   // making no move already works
let ans = hi;
while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (canLevel(mid)) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
process.stdout.write(ans + "\n");
