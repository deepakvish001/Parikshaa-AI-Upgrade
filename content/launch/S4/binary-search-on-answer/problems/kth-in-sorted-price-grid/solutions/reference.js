// Prices reach about 3 * 10^13, below 2^53, so plain JavaScript numbers are exact here.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], k = data[1];
const s = new Array(n), d = new Array(n);
for (let i = 0; i < n; i++) {
    s[i] = data[2 + 2 * i];
    d[i] = data[3 + 2 * i];
}

// How many cells have price <= x? Stops as soon as the count reaches k.
function countAtMost(x) {
    let j = n, total = 0;
    for (let i = 0; i < n; i++) {
        while (j > 0 && s[i] + (j - 1) * d[i] > x) j--;
        if (j === 0) break;
        total += j;
        if (total >= k) return total;
    }
    return total;
}

let lo = s[0];
let hi = s[n - 1] + (n - 1) * d[n - 1];
let ans = hi;
while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (countAtMost(mid) >= k) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
process.stdout.write(ans + "\n");
