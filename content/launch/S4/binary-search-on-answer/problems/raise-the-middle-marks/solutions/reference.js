// k and the answers reach 10^18, beyond 2^53, so they are BigInt; marks and counts stay plain numbers.
const tok = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(tok[0]), q = Number(tok[1]);
const a = Float64Array.from(tok.slice(2, 2 + n), Number).sort();
const h = (n + 1) / 2;
const up = Array.from(a.subarray((n - 1) / 2), (v) => BigInt(v));   // the upper half, sorted
const pre = new Array(h + 1);
pre[0] = 0n;
for (let i = 0; i < h; i++) pre[i + 1] = pre[i] + up[i];

// First index i with up[i] >= x, or h if there is none: how many marks of the upper half are below x.
function firstAtLeast(x) {
    let lo = 0, hi = h - 1, ans = h;
    while (lo <= hi) {
        const mid = lo + Math.floor((hi - lo) / 2);
        if (up[mid] >= x) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    return ans;
}

const H = BigInt(h);
const out = [];
for (let t = 0; t < q; t++) {
    const k = BigInt(tok[2 + n + t]);
    let lo = up[0], hi = up[h - 1] + k / H;
    let ans = lo;
    while (lo <= hi) {
        const mid = lo + (hi - lo) / 2n;
        const c = firstAtLeast(mid);
        const cost = BigInt(c) * mid - pre[c];
        if (cost <= k) {
            ans = mid;
            lo = mid + 1n;
        } else {
            hi = mid - 1n;
        }
    }
    out.push(ans.toString());
}
process.stdout.write(out.join("\n") + "\n");
