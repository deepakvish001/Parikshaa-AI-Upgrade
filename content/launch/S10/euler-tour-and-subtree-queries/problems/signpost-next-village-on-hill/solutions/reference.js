// parent[v] is the upper village of v (v = 2..n). Return one village for every query [u, t].
function nextVillages(n, parent, queries) {
    const kids = Array.from({ length: n + 1 }, () => []);
    const down = Array.from({ length: n + 1 }, () => []);
    for (let v = 2; v <= n; v++) kids[parent[v]].push(v);
    const order = [], stack = [1], tin = new Int32Array(n + 1), size = new Int32Array(n + 1).fill(1);
    while (stack.length > 0) {
        const v = stack.pop();
        tin[v] = order.length;
        order.push(v);
        for (const c of kids[v]) stack.push(c);
    }
    for (let i = n - 1; i > 0; i--) size[parent[order[i]]] += size[order[i]];
    for (let i = 1; i < n; i++) down[parent[order[i]]].push(order[i]);
    return queries.map(([u, t]) => {
        if (u === t) return u;
        if (!(tin[u] < tin[t] && tin[t] < tin[u] + size[u])) return parent[u];
        let low = 0, high = down[u].length - 1;
        while (low < high) {
            const mid = (low + high + 1) >> 1;
            if (tin[down[u][mid]] <= tin[t]) low = mid;
            else high = mid - 1;
        }
        return down[u][low];
    });
}

function main() {
    const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
    const n = data[0], q = data[1];
    const parent = [0, 0].concat(data.slice(2, n + 1));
    const queries = [];
    for (let i = 0; i < q; i++) queries.push([data[n + 1 + 2 * i], data[n + 2 + 2 * i]]);
    console.log(nextVillages(n, parent, queries).join("\n"));
}

main();
