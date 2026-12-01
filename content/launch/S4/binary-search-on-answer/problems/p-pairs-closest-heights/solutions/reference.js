const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], p = data[1];
const h = Int32Array.from(data.slice(2, 2 + n)).sort();   // a typed array sorts by value, not as text
let lo = 0, hi = h[n - 1] - h[0], ans = h[n - 1] - h[0];   // with x = the whole spread, any p pairs are allowed
while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    // check: greedy from the lowest altitude, pair neighbours whose gap is at most mid
    let cnt = 0;
    let i = 0;
    while (i + 1 < n && cnt < p) {
        if (h[i + 1] - h[i] <= mid) {
            cnt++;
            i += 2;
        } else {
            i++;
        }
    }
    if (cnt >= p) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
process.stdout.write(ans + "\n");
