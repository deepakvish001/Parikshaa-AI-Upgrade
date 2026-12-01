const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let p = 0;
const n1 = data[p++], n2 = data[p++], n3 = data[p++], q = data[p++];
const L1 = data.slice(p, p + n1); p += n1;
const L2 = data.slice(p, p + n2); p += n2;
const L3 = data.slice(p, p + n3); p += n3;
// G: every time of the 3 heats, sorted. Only these values can be an answer.
const G = Int32Array.from(L1.concat(L2, L3)).sort();
const N = G.length;
// c1[t]: how many times of heat 1 are <= G[t] (the same for heats 2 and 3)
const c1 = new Int32Array(N), c2 = new Int32Array(N), c3 = new Int32Array(N);
let x1 = 0, x2 = 0, x3 = 0;
for (let t = 0; t < N; t++) {
    const v = G[t];
    while (x1 < n1 && L1[x1] <= v) x1++;
    while (x2 < n2 && L2[x2] <= v) x2++;
    while (x3 < n3 && L3[x3] <= v) x3++;
    c1[t] = x1; c2[t] = x2; c3[t] = x3;
}
const out = [];
for (let t = 0; t < q; t++) {
    const p1 = data[p++], p2 = data[p++], p3 = data[p++], k = data[p++];
    let lo = 0, hi = N - 1, ans = N - 1;
    while (lo <= hi) {
        const mid = lo + Math.floor((hi - lo) / 2);
        const have = Math.min(p1, c1[mid]) + Math.min(p2, c2[mid]) + Math.min(p3, c3[mid]);
        if (have >= k) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    out.push(G[ans]);
}
process.stdout.write(out.join("\n") + "\n");
