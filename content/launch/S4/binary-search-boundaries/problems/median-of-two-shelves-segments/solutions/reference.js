const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let p = 0;
const n = data[p++], m = data[p++], q = data[p++];
const A = data.slice(p, p + n);
p += n;
const B = data.slice(p, p + m);
p += m;

// first index in v[lo..hi] with v[idx] >= x (strict: > x), or hi + 1 when there is none (first true)
function firstTrue(v, lo, hi, x, strict) {
    let ans = hi + 1;
    while (lo <= hi) {
        const mid = lo + Math.floor((hi - lo) / 2);
        if (strict ? v[mid] > x : v[mid] >= x) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    return ans;
}

const out = [];
for (let t = 0; t < q; t++) {
    const l1 = data[p++], r1 = data[p++], l2 = data[p++], r2 = data[p++];
    const s1 = l1 - 1, s2 = l2 - 1;
    const a = r1 - l1 + 1, b = r2 - l2 + 1;
    const k = Math.floor((a + b + 1) / 2);
    let lo = Math.max(0, k - b);
    let hi = Math.min(a, k) - 1;
    let ans = Math.min(a, k);
    while (lo <= hi) {
        const mid = lo + Math.floor((hi - lo) / 2);
        const j = k - mid;
        if (B[s2 + j - 1] <= A[s1 + mid]) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    const i = ans, j = k - i;
    let med = 0;
    if (i > 0) med = A[s1 + i - 1];
    if (j > 0 && B[s2 + j - 1] > med) med = B[s2 + j - 1];
    let cnt = firstTrue(A, s1, s1 + a - 1, med, true) - firstTrue(A, s1, s1 + a - 1, med, false);
    cnt += firstTrue(B, s2, s2 + b - 1, med, true) - firstTrue(B, s2, s2 + b - 1, med, false);
    out.push(med + " " + cnt);
}
process.stdout.write(out.join("\n") + "\n");
