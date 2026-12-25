function push(heap, d, x) {
    let i = heap.length;
    heap.push(null);
    while (i > 0 && heap[(i - 1) >> 1][0] > d) {
        heap[i] = heap[(i - 1) >> 1];
        i = (i - 1) >> 1;
    }
    heap[i] = [d, x];
}
function pop(heap) {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length > 0) {
        let i = 0;
        while (2 * i + 1 < heap.length) {
            let c = 2 * i + 1;
            if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++;
            if (heap[c][0] >= last[0]) break;
            heap[i] = heap[c];
            i = c;
        }
        heap[i] = last;
    }
    return top;
}

function fastestTrip(n, roads) {
    if (n === 1) return 0;
    const levels = Array.from({ length: n + 1 }, () => new Set());
    levels[1].add(0);
    for (const [u, v, f] of roads) {
        levels[u].add(f);
        levels[v].add(f);
    }
    const ids = Array.from({ length: n + 1 }, () => new Map());
    const owner = [];
    const edges = [];
    for (let p = 1; p <= n; p++) {
        let below = null;
        for (const level of [...levels[p]].sort((a, b) => a - b)) {
            const node = owner.length;
            ids[p].set(level, node);
            owner.push(p);
            edges.push([]);
            if (below !== null) {
                edges[node - 1].push([node, level - below]);
                edges[node].push([node - 1, 0]);
            }
            below = level;
        }
    }
    for (const [u, v, f, w] of roads) {
        const a = ids[u].get(f);
        const b = ids[v].get(f);
        edges[a].push([b, w]);
        edges[b].push([a, w]);
    }
    const dist = new Array(owner.length).fill(-1);
    const start = ids[1].get(0);
    dist[start] = 0;
    const heap = [[0, start]];
    while (heap.length > 0) {
        const [d, x] = pop(heap);
        if (d > dist[x]) continue;
        if (owner[x] === n) return d;
        for (const [y, cost] of edges[x]) {
            if (dist[y] < 0 || d + cost < dist[y]) {
                dist[y] = d + cost;
                push(heap, dist[y], y);
            }
        }
    }
    return -1;
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const roads = [];
for (let k = 0; k < data[1]; k++) roads.push(data.slice(2 + 4 * k, 6 + 4 * k));
console.log(String(fastestTrip(data[0], roads)));
