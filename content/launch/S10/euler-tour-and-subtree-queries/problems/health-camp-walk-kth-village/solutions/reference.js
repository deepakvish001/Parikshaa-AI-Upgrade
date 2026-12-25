// An event is [type, x]: a village for type 1, k for type 2. Return the answers of the type 2 events.
function campStops(n, parent, events) {
    const kids = Array.from({ length: n + 1 }, () => []);
    for (let v = 2; v <= n; v++) kids[parent[v]].push(v);
    const order = [], stack = [1], tin = new Int32Array(n + 1), size = new Int32Array(n + 1).fill(1);
    while (stack.length > 0) {
        const v = stack.pop();
        tin[v] = order.length;
        order.push(v);
        for (let i = kids[v].length - 1; i >= 0; i--) stack.push(kids[v][i]);
    }
    for (let i = n - 1; i > 0; i--) size[parent[order[i]]] += size[order[i]];
    let base = 1;
    while (base < n) base *= 2;
    const low = new Int32Array(2 * base).fill(1000000), count = new Int32Array(2 * base), extra = new Int32Array(2 * base);
    for (let i = 0; i < n; i++) {
        low[base + i] = 0;
        count[base + i] = 1;
    }
    const pull = (i) => {
        const a = low[2 * i], b = low[2 * i + 1];
        low[i] = Math.min(a, b) + extra[i];
        count[i] = (a <= b ? count[2 * i] : 0) + (b <= a ? count[2 * i + 1] : 0);
    };
    for (let i = base - 1; i > 0; i--) pull(i);
    const apply = (i, delta) => {
        low[i] += delta;
        extra[i] += delta;
    };
    const cover = (left, right, delta) => {
        const first = left + base, last = right + base - 1;
        for (let a = first, b = last + 1; a < b; a >>= 1, b >>= 1) {
            if (a & 1) apply(a++, delta);
            if (b & 1) apply(--b, delta);
        }
        for (let i = first >> 1; i > 0; i >>= 1) pull(i);
        for (let i = last >> 1; i > 0; i >>= 1) pull(i);
    };
    const closed = new Uint8Array(n + 1);
    const answers = [];
    for (const [kind, x] of events) {
        if (kind === 1) {
            closed[x] ^= 1;
            cover(tin[x], tin[x] + size[x], closed[x] ? 1 : -1);
        } else {
            if (x > count[1]) {
                answers.push(-1);
                continue;
            }
            let i = 1, want = 0, k = x;
            while (i < base) {
                want -= extra[i];
                i *= 2;
                if (low[i] !== want) {
                    i++;
                } else if (count[i] < k) {
                    k -= count[i];
                    i++;
                }
            }
            answers.push(order[i - base]);
        }
    }
    return answers;
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], q = data[1];
const parent = [0, 0].concat(data.slice(2, n + 1));
const events = [];
for (let i = 0; i < q; i++) events.push([data[n + 1 + 2 * i], data[n + 2 + 2 * i]]);
console.log(campStops(n, parent, events).join("\n"));
