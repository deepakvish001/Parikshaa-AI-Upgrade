function build(s) {
    const n = s.length;
    const nx = new Int32Array((2 * n + 2) * 26), lk = new Int32Array(2 * n + 2), ln = new Int32Array(2 * n + 2);
    const ep = new Int32Array(n + 1);
    let states = 1, last = 0;
    lk[0] = -1;
    for (let e = 1; e <= n; e++) {
        const c = s.charCodeAt(e - 1) - 97, cur = states++;
        let p = last;
        ln[cur] = ln[last] + 1;
        while (p >= 0 && !nx[p * 26 + c]) { nx[p * 26 + c] = cur; p = lk[p]; }
        if (p >= 0) {
            const q = nx[p * 26 + c];
            if (ln[p] + 1 === ln[q]) lk[cur] = q;
            else {
                const cl = states++;
                nx.copyWithin(cl * 26, q * 26, q * 26 + 26);
                ln[cl] = ln[p] + 1;
                lk[cl] = lk[q];
                while (p >= 0 && nx[p * 26 + c] === q) { nx[p * 26 + c] = cl; p = lk[p]; }
                lk[q] = lk[cur] = cl;
            }
        }
        last = cur;
        ep[e] = cur;
    }
    return { lk, ln, ep, states };
}

function shortestClips(s) {
    const n = s.length;
    const { lk, ln, ep, states } = build(s);
    const child = new Uint8Array(states);
    for (let v = 1; v < states; v++) child[lk[v]] = 1;
    const start = new Array(n + 1).fill(0), best = new Array(n + 2).fill(n);
    const byLen = Array.from({ length: n + 1 }, () => []);
    for (let e = 1; e <= n; e++) {
        const v = ep[e];
        if (!child[v]) {
            const m = ln[lk[v]] + 1;
            start[e] = e - m + 1;
            byLen[m].push(e);
        }
    }
    const skp = new Int32Array(n + 2);
    for (let i = 0; i <= n + 1; i++) skp[i] = i;
    const find = (x) => {
        while (skp[x] !== x) { skp[x] = skp[skp[x]]; x = skp[x]; }
        return x;
    };
    for (let m = 1; m <= n; m++)
        for (const e of byLen[m])
            for (let i = find(e - m + 1); i <= e; i = find(i + 1)) {
                best[i] = m;
                skp[i] = i + 1;
            }
    const far = 1000000000;
    const firstEnd = new Array(n + 2).fill(far);
    for (let e = 1; e <= n; e++)
        if (start[e]) firstEnd[start[e]] = Math.min(firstEnd[start[e]], e);
    let after = far;
    for (let i = n; i >= 1; i--) {
        best[i] = Math.min(best[i], after - i + 1);
        after = Math.min(after, firstEnd[i]);
    }
    let before = -far;
    for (let i = 1; i <= n; i++) {
        best[i] = Math.min(best[i], i - before + 1);
        if (start[i]) before = Math.max(before, start[i]);
    }
    return best.slice(1, n + 1);
}

function main() {
    const s = require("fs").readFileSync(0, "utf8").trim();
    console.log(shortestClips(s).join(" "));
}

main();
