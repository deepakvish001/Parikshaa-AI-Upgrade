// parent[v] for v = 2..n; an event is [type, v, x, k] or [type, v]. Return the type 2 totals.
function snowTotals(n, parent, events) {
    const kids = Array.from({ length: n + 1 }, () => []);
    for (let v = 2; v <= n; v++) kids[parent[v]].push(v);
    const order = [], stack = [1], tin = new Int32Array(n + 1), size = new Int32Array(n + 1).fill(1);
    const deep = new Float64Array(n + 1), below = new Float64Array(n + 1);
    while (stack.length > 0) {
        const v = stack.pop();
        order.push(v);
        tin[v] = order.length;
        if (v > 1) deep[v] = deep[parent[v]] + 1;
        below[v] = deep[v];
        for (const c of kids[v]) stack.push(c);
    }
    for (let i = n - 1; i > 0; i--) {
        size[parent[order[i]]] += size[order[i]];
        below[parent[order[i]]] += below[order[i]];
    }
    const flat = new Float64Array(n + 2), slope = new Float64Array(n + 2), own = new Float64Array(n + 2);
    const add = (tree, i, value) => {
        for (; i <= n; i += i & -i) tree[i] += value;
    };
    const total = (tree, i) => {
        let result = 0;
        for (; i > 0; i &= i - 1) result += tree[i];
        return result;
    };
    const answers = [];
    for (const [kind, v, x, k] of events) {
        const first = tin[v], after = tin[v] + size[v];
        if (kind === 1) {
            const base = x - k * deep[v];
            add(flat, first, base);
            add(flat, after, -base);
            add(slope, first, k);
            add(slope, after, -k);
            add(own, first, size[v] * x + k * (below[v] - deep[v] * size[v]));
        } else {
            const above = size[v] * total(flat, first) + below[v] * total(slope, first);
            const under = total(own, after - 1) - total(own, first);
            answers.push(above + under);
        }
    }
    return answers;
}

function main() {
    const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
    const n = data[0], q = data[1];
    const parent = [0, 0].concat(data.slice(2, n + 1));
    let at = n + 1;
    const events = [];
    for (let i = 0; i < q; i++) {
        const width = data[at] === 1 ? 4 : 2;
        events.push(data.slice(at, at + width));
        at += width;
    }
    console.log(snowTotals(n, parent, events).join("\n"));
}

main();
