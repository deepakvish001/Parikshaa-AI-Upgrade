// parent[v] for v = 2..n; swaps are 1-based [i, j]. Return 1 or 0 for every swap.
function checkLog(n, parent, log, swaps) {
    const kids = Array.from({ length: n + 1 }, () => []);
    for (let v = 2; v <= n; v++) kids[parent[v]].push(v);
    const order = [], stack = [1], tin = new Int32Array(n + 1), size = new Int32Array(n + 1).fill(1);
    while (stack.length > 0) {
        const v = stack.pop();
        tin[v] = order.length;
        order.push(v);
        for (const c of kids[v]) stack.push(c);
    }
    for (let i = n - 1; i > 0; i--) size[parent[order[i]]] += size[order[i]];
    log = log.slice();
    const breaks = (k) => {
        const p = parent[log[k + 1]], a = log[k];
        return p !== 0 && tin[p] <= tin[a] && tin[a] < tin[p] + size[p] ? 0 : 1;
    };
    let bad = 0;
    for (let k = 0; k + 1 < n; k++) bad += breaks(k);
    return swaps.map(([i, j]) => {
        const a = i - 1, b = j - 1;
        const near = [...new Set([a - 1, a, b - 1, b])].filter((k) => k >= 0 && k < n - 1);
        for (const k of near) bad -= breaks(k);
        [log[a], log[b]] = [log[b], log[a]];
        for (const k of near) bad += breaks(k);
        return bad === 0 ? 1 : 0;
    });
}

function main() {
    const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
    const n = data[0], q = data[1];
    const parent = [0, 0].concat(data.slice(2, n + 1));
    const log = data.slice(n + 1, 2 * n + 1);
    const swaps = [];
    for (let k = 0; k < q; k++) swaps.push([data[2 * n + 1 + 2 * k], data[2 * n + 2 + 2 * k]]);
    console.log(checkLog(n, parent, log, swaps).map((a) => (a ? "YES" : "NO")).join("\n"));
}

main();
