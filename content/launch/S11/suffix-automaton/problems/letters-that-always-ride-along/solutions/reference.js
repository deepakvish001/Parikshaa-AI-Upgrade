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
    return { nx, lk, ln, ep, states };
}

function forcedAround(s, queries) {
    const n = s.length;
    const { nx, lk, ln, ep, states } = build(s);
    const cnt = new Int32Array(n + 1), order = new Int32Array(states);
    for (let v = 0; v < states; v++) cnt[ln[v]]++;
    for (let i = 1; i <= n; i++) cnt[i] += cnt[i - 1];
    for (let v = 0; v < states; v++) order[--cnt[ln[v]]] = v;
    const atEnd = new Uint8Array(states);
    for (let v = ep[n]; v > 0; v = lk[v]) atEnd[v] = 1;
    const right = new Int32Array(states);
    for (let i = states - 1; i >= 0; i--) {
        const v = order[i];
        let degree = 0, w = 0;
        for (let c = 0; c < 26; c++)
            if (nx[v * 26 + c]) { degree++; w = nx[v * 26 + c]; }
        if (!atEnd[v] && degree === 1) right[v] = right[w] + 1;
    }
    const up = [new Int32Array(states)];
    for (let v = 1; v < states; v++) up[0][v] = lk[v];
    for (let k = 1; k < 17; k++) {
        const prev = up[k - 1], row = new Int32Array(states);
        for (let v = 0; v < states; v++) row[v] = prev[prev[v]];
        up.push(row);
    }
    return queries.map(([l, r]) => {
        const size = r - l + 1;
        let v = ep[r];
        for (let k = 16; k >= 0; k--)
            if (ln[up[k][v]] >= size) v = up[k][v];
        return [ln[v] - size, right[v]];
    });
}

function main() {
    const data = require("fs").readFileSync(0, "utf8").split(/\s+/);
    const q = Number(data[1]);
    const queries = [];
    for (let i = 0; i < q; i++) queries.push([Number(data[2 + 2 * i]), Number(data[3 + 2 * i])]);
    console.log(forcedAround(data[0], queries).map((a) => a[0] + " " + a[1]).join("\n"));
}

main();
