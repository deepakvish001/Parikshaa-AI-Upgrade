const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], m = data[1], k = data[2];   // k <= 10^10 < 2^53: exact as a number
const p = Float64Array.from(data.slice(3, 3 + n)).sort();
const d = Float64Array.from(data.slice(3 + n, 3 + n + m)).sort();

// How many combos cost at most x? p and d are sorted; j only moves left while i moves right.
function countLe(x) {
    let j = m - 1, cnt = 0;
    for (let i = 0; i < n; i++) {
        while (j >= 0 && p[i] + d[j] > x) j--;
        if (j < 0) break;
        cnt += j + 1;
    }
    return cnt;
}

let lo = p[0] + d[0], hi = p[n - 1] + d[m - 1];
let ans = hi;
while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (countLe(mid) >= k) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
const same = countLe(ans) - countLe(ans - 1);
process.stdout.write(ans + " " + same + "\n");
