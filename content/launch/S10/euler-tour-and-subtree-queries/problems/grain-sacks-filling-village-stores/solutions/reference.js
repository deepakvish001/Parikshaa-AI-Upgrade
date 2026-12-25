// An event is [type, v, L] (L is 0 for types 2 and 3). Return the totals of the type 2 events.
function storeTotals(n, parent, cap, events) {
    const kids = Array.from({ length: n + 1 }, () => []);
    for (let v = 2; v <= n; v++) kids[parent[v]].push(v);
    const order = [], stack = [1], tin = new Int32Array(n + 1), size = new Int32Array(n + 1).fill(1);
    while (stack.length > 0) {
        const v = stack.pop();
        order.push(v);
        tin[v] = order.length;
        for (let i = kids[v].length - 1; i >= 0; i--) stack.push(kids[v][i]);
    }
    for (let i = n - 1; i > 0; i--) size[parent[order[i]]] += size[order[i]];
    const room = new Float64Array(n + 1), held = new Float64Array(n + 1), have = new Float64Array(n + 1);
    for (let i = 1; i <= n; i++) room[i] = i & -i;
    let top = 1;
    while (top * 2 <= n) top *= 2;
    const add = (tree, i, value) => {
        for (; i <= n; i += i & -i) tree[i] += value;
    };
    const total = (tree, i) => {
        let result = 0;
        for (; i > 0; i &= i - 1) result += tree[i];
        return result;
    };
    const nextOpen = (pos) => {
        let k = total(room, pos - 1) + 1, at = 0;
        for (let step = top; step > 0; step >>= 1) {
            if (at + step <= n && room[at + step] < k) {
                at += step;
                k -= room[at];
            }
        }
        return at + 1;
    };
    const answers = [];
    for (let [kind, v, left] of events) {
        const first = tin[v], after = tin[v] + size[v];
        if (kind === 1) {
            let pos = first;
            while (left > 0) {
                pos = nextOpen(pos);
                if (pos >= after) break;
                const u = order[pos - 1];
                const give = Math.min(left, cap[u] - have[u]);
                have[u] += give;
                left -= give;
                add(held, pos, give);
                if (have[u] === cap[u]) {
                    add(room, pos, -1);
                    pos++;
                }
            }
        } else if (kind === 2) {
            answers.push(total(held, after - 1) - total(held, first - 1));
        } else if (have[v] > 0) {
            if (have[v] === cap[v]) add(room, first, 1);
            add(held, first, -have[v]);
            have[v] = 0;
        }
    }
    return answers;
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], q = data[1];
const parent = [0, 0].concat(data.slice(2, n + 1));
const cap = [0].concat(data.slice(n + 1, 2 * n + 1));
let at = 2 * n + 1;
const events = [];
for (let i = 0; i < q; i++) {
    const kind = data[at], v = data[at + 1];
    at += 2;
    let amount = 0;
    if (kind === 1) amount = data[at++];
    events.push([kind, v, amount]);
}
console.log(storeTotals(n, parent, cap, events).join("\n"));
