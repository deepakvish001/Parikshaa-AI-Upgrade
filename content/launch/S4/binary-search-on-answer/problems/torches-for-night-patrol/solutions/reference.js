const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let p = 0;
const m = Number(data[p++]), q = Number(data[p++]);
const c = [];
for (let i = 0; i < m; i++) c.push(Number(data[p++]));
c.sort((a, b) => a - b);
// pre[k]: total charge of the k weakest batteries. At most 10^14, well inside the 2^53 of a JS number.
const pre = new Array(m + 1).fill(0);
for (let i = 0; i < m; i++) pre[i + 1] = pre[i] + c[i];

// The first index i with c[i] >= x (m if none): the module's binary search, "first true".
function firstAtLeast(x) {
    let lo = 0, hi = m - 1, res = m;
    while (lo <= hi) {
        const mid = lo + Math.floor((hi - lo) / 2);
        if (c[mid] >= x) {
            res = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    return res;
}

const out = [];
for (let j = 0; j < q; j++) {
    const g = Number(data[p++]);
    let lo = 1, hi = Math.floor(pre[m] / g), ans = 0;   // T = 0 always works
    while (lo <= hi) {
        const mid = lo + Math.floor((hi - lo) / 2);
        const k = firstAtLeast(mid);   // c[0..k-1] < mid
        const full = m - k;            // the others give mid hours each, never more
        // every value here is at most pre[m] <= 10^14 (mid * full is at most the charge of those full batteries), exact in a double
        const ok = full >= g || pre[k] + mid * full >= g * mid;
        if (ok) {
            ans = mid;
            lo = mid + 1;
        } else {
            hi = mid - 1;
        }
    }
    out.push(String(ans));
}
process.stdout.write(out.join("\n") + "\n");
