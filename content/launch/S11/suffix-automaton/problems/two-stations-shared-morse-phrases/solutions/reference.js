const nx = new Int32Array(200005 * 26), lk = new Int32Array(200005), ln = new Int32Array(200005), mk = new Int32Array(200005);
let states = 1;

function splitState(p, q, c) {
    const cl = states++;
    nx.copyWithin(cl * 26, q * 26, q * 26 + 26);
    ln[cl] = ln[p] + 1;
    lk[cl] = lk[q];
    mk[cl] = mk[q];
    while (p >= 0 && nx[p * 26 + c] === q) { nx[p * 26 + c] = cl; p = lk[p]; }
    lk[q] = cl;
    return cl;
}

function extendFrom(last, c) {
    let q = nx[last * 26 + c];
    if (q) return ln[q] === ln[last] + 1 ? q : splitState(last, q, c);
    const cur = states++;
    let p = last;
    ln[cur] = ln[last] + 1;
    while (p >= 0 && !nx[p * 26 + c]) { nx[p * 26 + c] = cur; p = lk[p]; }
    if (p >= 0) {
        q = nx[p * 26 + c];
        lk[cur] = ln[q] === ln[p] + 1 ? q : splitState(p, q, c);
    }
    return cur;
}

function sharedCounts(events) {
    lk[0] = -1;
    const last = [0, 0];
    let total = 0;
    const out = [];
    for (const [x, ch] of events) {
        const side = x - 1;
        let v = (last[side] = extendFrom(last[side], ch.charCodeAt(0) - 97));
        const bit = 1 << side;
        while (v > 0 && !(mk[v] & bit)) {
            mk[v] |= bit;
            if (mk[v] === 3) total += ln[v] - ln[lk[v]];
            v = lk[v];
        }
        out.push(total);
    }
    return out;
}

function main() {
    const data = require("fs").readFileSync(0, "utf8").split(/\s+/);
    const q = Number(data[0]);
    const events = [];
    for (let i = 0; i < q; i++) events.push([Number(data[1 + 2 * i]), data[2 + 2 * i]]);
    console.log(sharedCounts(events).join("\n"));
}

main();
