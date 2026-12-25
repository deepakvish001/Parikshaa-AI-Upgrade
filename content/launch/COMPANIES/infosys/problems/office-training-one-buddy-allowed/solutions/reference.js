function bestBatch(n, parent, w) {
    const out = new Array(n + 1).fill(0);
    const alone = w.slice();
    const gain = new Array(n + 1).fill(-Infinity);
    const pair = new Array(n + 1).fill(0);
    for (let v = n; v >= 1; v--) {
        if (gain[v] !== -Infinity) pair[v] = alone[v] + gain[v];
        const best = Math.max(out[v], alone[v], pair[v]);
        if (v > 1) {
            const p = parent[v];
            out[p] += best;
            alone[p] += out[v];
            gain[p] = Math.max(gain[p], alone[v] - out[v]);
        }
    }
    return Math.max(out[1], alone[1], pair[1]);
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s).map(Number);
const n = data[0];
const w = [0].concat(data.slice(1, n + 1));
const parent = [0, 0].concat(data.slice(n + 1, 2 * n));
console.log(String(bestBatch(n, parent, w)));
