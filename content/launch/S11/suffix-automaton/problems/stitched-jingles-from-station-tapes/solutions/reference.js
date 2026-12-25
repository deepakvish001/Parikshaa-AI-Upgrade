const MOD = 1000000007;
const nx = new Int32Array(200005 * 26), lk = new Int32Array(200005), ln = new Int32Array(200005);
let states = 0;

function newState() {
    nx.fill(0, states * 26, states * 26 + 26);
    return states++;
}

function build(s) {
    states = 0;
    newState();
    lk[0] = -1;
    ln[0] = 0;
    let last = 0;
    for (let i = 0; i < s.length; i++) {
        const c = s.charCodeAt(i) - 97, cur = newState();
        let p = last;
        ln[cur] = ln[last] + 1;
        lk[cur] = 0;
        while (p >= 0 && !nx[p * 26 + c]) { nx[p * 26 + c] = cur; p = lk[p]; }
        if (p >= 0) {
            const q = nx[p * 26 + c];
            if (ln[p] + 1 === ln[q]) lk[cur] = q;
            else {
                const cl = newState();
                nx.copyWithin(cl * 26, q * 26, q * 26 + 26);
                ln[cl] = ln[p] + 1;
                lk[cl] = lk[q];
                while (p >= 0 && nx[p * 26 + c] === q) { nx[p * 26 + c] = cl; p = lk[p]; }
                lk[q] = lk[cur] = cl;
            }
        }
        last = cur;
    }
}

function countJingles(tapes) {
    const jump = new Array(26).fill(0);
    let total = 0;
    for (let i = tapes.length - 1; i >= 0; i--) {
        build(tapes[i]);
        const n = tapes[i].length;
        const cnt = new Int32Array(n + 1), order = new Int32Array(states);
        for (let v = 0; v < states; v++) cnt[ln[v]]++;
        for (let j = 1; j <= n; j++) cnt[j] += cnt[j - 1];
        for (let v = 0; v < states; v++) order[--cnt[ln[v]]] = v;
        const ways = new Array(states).fill(0);
        for (let j = states - 1; j >= 0; j--) {
            const v = order[j];
            let here = 1 + total;
            for (let c = 0; c < 26; c++)
                if (nx[v * 26 + c]) here += ways[nx[v * 26 + c]] - jump[c];
            ways[v] = ((here % MOD) + MOD) % MOD;
        }
        for (let c = 0; c < 26; c++)
            if (nx[c]) {
                total += ways[nx[c]] - jump[c];
                jump[c] = ways[nx[c]];
            }
        total = ((total % MOD) + MOD) % MOD;
    }
    return total;
}

function main() {
    const data = require("fs").readFileSync(0, "utf8").split(/\s+/);
    console.log(countJingles(data.slice(1, 1 + Number(data[0]))));
}

main();
