function countPairs(n, d, x, r) {
    const order = Array.from({ length: n }, (_, i) => i).sort((a, b) => x[a] - x[b]);
    const pos = order.map((i) => x[i]);
    const tree = new Int32Array(n + 1);
    const change = (k, v) => {
        for (; k <= n; k += k & -k) tree[k] += v;
    };
    const upto = (k) => {
        let s = 0;
        for (; k > 0; k &= k - 1) s += tree[k];
        return s;
    };
    const ends = [];
    for (let k = 0; k < n; k++) if (r[order[k]] >= d) ends.push([pos[k] + r[order[k]], k]);
    ends.sort((a, b) => a[0] - b[0]);
    let added = 0, gone = 0, total = 0;
    for (const j of order) {
        const here = x[j];
        while (added < n && pos[added] <= here - d) {
            if (r[order[added]] >= d) change(added + 1, 1);
            added++;
        }
        while (gone < ends.length && ends[gone][0] < here) {
            change(ends[gone][1] + 1, -1);
            gone++;
        }
        let lo = 0, hi = n;
        while (lo < hi) {
            const mid = (lo + hi) >> 1;
            if (pos[mid] < here - r[j]) lo = mid + 1;
            else hi = mid;
        }
        if (lo < added) total += upto(added) - upto(lo);
    }
    return total;
}

function main() {
    const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
    const n = data[0], d = data[1], x = [], r = [];
    for (let i = 0; i < n; i++) {
        x.push(data[2 + 2 * i]);
        r.push(data[3 + 2 * i]);
    }
    console.log(String(countPairs(n, d, x, r)));
}

main();
