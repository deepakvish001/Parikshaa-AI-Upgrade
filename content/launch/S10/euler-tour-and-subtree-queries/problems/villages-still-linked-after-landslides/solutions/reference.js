// parent[v] is the upper village of v (v = 2..n). Return one count for every query.
function linkedCounts(n, parent, queries) {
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
    return queries.map((cut) => {
        const starts = Int32Array.from(cut, (v) => tin[v]).sort();
        let end = 0, total = 0;
        for (const t of starts) {
            if (t >= end) {
                total += size[order[t]];
                end = t + size[order[t]];
            }
        }
        return n - total;
    });
}

function main() {
    const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
    const n = data[0], q = data[1];
    const parent = [0, 0].concat(data.slice(2, n + 1));
    let at = n + 1;
    const queries = [];
    for (let i = 0; i < q; i++) {
        const k = data[at];
        queries.push(data.slice(at + 1, at + 1 + k));
        at += k + 1;
    }
    console.log(linkedCounts(n, parent, queries).join("\n"));
}

main();
