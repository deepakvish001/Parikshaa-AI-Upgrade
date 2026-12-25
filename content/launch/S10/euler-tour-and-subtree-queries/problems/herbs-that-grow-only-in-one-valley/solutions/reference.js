// An event is [type, v, c] (c is 0 for type 2). Return the counts of the type 2 events.
function localHerbs(n, parent, start, events) {
    const herb = start.slice(), up = parent.slice();
    up[1] = 0;
    const kids = Array.from({ length: n + 1 }, () => []), places = Array.from({ length: n + 1 }, () => []);
    for (let v = 2; v <= n; v++) kids[parent[v]].push(v);
    const order = [], stack = [1];
    while (stack.length > 0) {
        const v = stack.pop();
        order.push(v);
        for (const c of kids[v]) stack.push(c);
    }
    const size = new Int32Array(n + 1).fill(1), heavy = new Int32Array(n + 1), tin = new Int32Array(n + 1);
    const depth = new Int32Array(n + 1), head = new Int32Array(n + 1).fill(1);
    for (let i = n - 1; i > 0; i--) {
        const v = order[i], p = up[v];
        size[p] += size[v];
        if (!heavy[p] || size[v] > size[heavy[p]]) heavy[p] = v;
    }
    for (let i = 0; i < n; i++) {
        const v = order[i];
        tin[v] = i + 1;
        if (v > 1) {
            depth[v] = depth[up[v]] + 1;
            head[v] = heavy[up[v]] === v ? head[up[v]] : v;
        }
        places[herb[v]].push(i + 1);
    }
    const lca = (a, b) => {
        while (head[a] !== head[b]) {
            if (depth[head[a]] < depth[head[b]]) [a, b] = [b, a];
            a = up[head[a]];
        }
        return depth[a] < depth[b] ? a : b;
    };
    const lower = (list, value) => {
        let low = 0, high = list.length;
        while (low < high) {
            const mid = (low + high) >> 1;
            if (list[mid] < value) low = mid + 1;
            else high = mid;
        }
        return low;
    };
    const tree = new Int32Array(n + 1), mark = new Int32Array(n + 1);
    const add = (i, value) => {
        for (; i <= n; i += i & -i) tree[i] += value;
    };
    const total = (i) => {
        let result = 0;
        for (; i > 0; i &= i - 1) result += tree[i];
        return result;
    };
    const place = (kind) => {
        const found = places[kind];
        const now = found.length === 0 ? 0 : tin[lca(order[found[0] - 1], order[found[found.length - 1] - 1])];
        if (now !== mark[kind]) {
            if (mark[kind]) add(mark[kind], -1);
            if (now) add(now, 1);
            mark[kind] = now;
        }
    };
    for (let kind = 1; kind <= n; kind++) if (places[kind].length) place(kind);
    const answers = [];
    for (const [what, v, c] of events) {
        if (what === 1) {
            const old = herb[v];
            places[old].splice(lower(places[old], tin[v]), 1);
            places[c].splice(lower(places[c], tin[v]), 0, tin[v]);
            herb[v] = c;
            place(old);
            place(c);
        } else {
            answers.push(total(tin[v] + size[v] - 1) - total(tin[v] - 1));
        }
    }
    return answers;
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], q = data[1];
const parent = [0, 0].concat(data.slice(2, n + 1));
const herb = [0].concat(data.slice(n + 1, 2 * n + 1));
let at = 2 * n + 1;
const events = [];
for (let i = 0; i < q; i++) {
    const what = data[at], v = data[at + 1];
    at += 2;
    let c = 0;
    if (what === 1) c = data[at++];
    events.push([what, v, c]);
}
console.log(localHerbs(n, parent, herb, events).join("\n"));
