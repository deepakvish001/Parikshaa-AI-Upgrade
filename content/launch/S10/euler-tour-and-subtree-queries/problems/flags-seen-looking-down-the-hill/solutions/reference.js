// parent[v] for v = 2..n, h[v] for v = 1..n. Return the n counts for villages 1..n.
function seenFlags(n, parent, h) {
    const kids = Array.from({ length: n + 1 }, () => []);
    for (let v = 2; v <= n; v++) kids[parent[v]].push(v);
    const value = new Array(n + 1).fill(1), path = new Array(n + 1).fill(0), place = [], hidden = [], before = [];
    const order = [], todo = [1];
    let length = 0;
    while (todo.length > 0) {
        const v = todo.pop();
        if (v < 0) {
            path[place[-v]] = hidden[-v];
            length = before[-v];
            continue;
        }
        order.push(v);
        let low = 0, high = length;
        while (low < high) {
            const mid = (low + high) >> 1;
            if (h[path[mid]] >= h[v]) low = mid + 1;
            else high = mid;
        }
        if (low) value[path[low - 1]] -= 1;
        place[v] = low;
        hidden[v] = path[low];
        before[v] = length;
        path[low] = v;
        length = low + 1;
        todo.push(-v);
        for (const c of kids[v]) todo.push(c);
    }
    for (let i = n - 1; i > 0; i--) value[parent[order[i]]] += value[order[i]];
    return value.slice(1);
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const parent = [0, 0].concat(data.slice(1, n));
const h = [0].concat(data.slice(n, 2 * n));
console.log(seenFlags(n, parent, h).join(" "));
