const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let p = 0;
const n = data[p++], m = data[p++], q = data[p++];
const H = data.slice(p, p + n * m);   // H[r * m + c], 0-based
p += n * m;
// top[c]: the row of the highest cell of column c
const top = new Int32Array(m);
for (let c = 0; c < m; c++) {
    let best = 0;
    for (let r = 1; r < n; r++) if (H[r * m + c] > H[best * m + c]) best = r;
    top[c] = best;
}
const out = [];
for (let t = 0; t < q; t++) {
    const c1 = data[p++] - 1, c2 = data[p++] - 1;
    let lo = c1, hi = c2, ar = -1, ac = -1;
    while (lo <= hi) {
        const mid = lo + Math.floor((hi - lo) / 2);
        const r = top[mid];
        const here = H[r * m + mid];
        if (mid > c1 && H[r * m + mid - 1] > here) {
            hi = mid - 1;
        } else if (mid < c2 && H[r * m + mid + 1] > here) {
            lo = mid + 1;
        } else {
            ar = r;
            ac = mid;
            break;
        }
    }
    out.push((ar + 1) + " " + (ac + 1));
}
process.stdout.write(out.join("\n") + "\n");
