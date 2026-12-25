// parent[v] for v = 2..n; events are [type, v]. Return the answers of the type 2 events.
function highestReach(n, parent, events) {
    const kids = Array.from({ length: n + 1 }, () => []);
    for (let v = 2; v <= n; v++) kids[parent[v]].push(v);
    const order = [], stack = [1], tin = new Int32Array(n + 1), size = new Int32Array(n + 1).fill(1);
    while (stack.length > 0) {
        const v = stack.pop();
        order.push(v);
        tin[v] = order.length;
        for (const c of kids[v]) stack.push(c);
    }
    for (let i = n - 1; i > 0; i--) size[parent[order[i]]] += size[order[i]];
    const up = [Int32Array.from(parent, (p) => p || 1)];
    for (let j = 1; j < 16; j++) up.push(Int32Array.from(up[j - 1], (x) => up[j - 1][x]));
    const shut = new Uint8Array(n + 1), tree = new Int32Array(n + 2), answers = [];
    const add = (i, change) => {
        for (; i <= n; i += i & -i) tree[i] += change;
    };
    const closedAbove = (v) => {
        let sum = 0;
        for (let i = tin[v]; i > 0; i &= i - 1) sum += tree[i];
        return sum;
    };
    for (let [kind, v] of events) {
        if (kind === 1) {
            shut[v] ^= 1;
            const step = shut[v] ? 1 : -1;
            add(tin[v], step);
            add(tin[v] + size[v], -step);
            continue;
        }
        const here = closedAbove(v);
        for (let j = 15; j >= 0; j--) if (closedAbove(up[j][v]) === here) v = up[j][v];
        answers.push(v);
    }
    return answers;
}

function main() {
    const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
    const n = data[0], q = data[1];
    const parent = [0, 0].concat(data.slice(2, n + 1));
    const events = [];
    for (let i = 0; i < q; i++) events.push([data[n + 1 + 2 * i], data[n + 2 + 2 * i]]);
    console.log(highestReach(n, parent, events).join("\n"));
}

main();
