// Sweep over the x positions where a roof starts or ends. Roofs that have started wait in a max-heap
// by height; a roof that has ended is thrown away only when it reaches the top (lazy deletion). The
// outline height at x is the top's height, or 0 if no roof is left. Values stay below 2^53.
function push(h, item) {
    h.push(item);
    let i = h.length - 1;
    while (i > 0) {
        const p = (i - 1) >> 1;
        if (h[p][0] >= h[i][0]) break;
        [h[p], h[i]] = [h[i], h[p]];
        i = p;
    }
}

function pop(h) {
    const last = h.pop();
    if (!h.length) return;
    h[0] = last;
    let i = 0;
    for (;;) {
        const a = 2 * i + 1, b = a + 1;
        let m = i;
        if (a < h.length && h[a][0] > h[m][0]) m = a;
        if (b < h.length && h[b][0] > h[m][0]) m = b;
        if (m === i) break;
        [h[m], h[i]] = [h[i], h[m]];
        i = m;
    }
}

function roofOutline(tents) {
    const xs = Array.from(new Set(tents.flatMap((t) => [t[0], t[1]]))).sort((a, b) => a - b);
    const sorted = tents.slice().sort((a, b) => a[0] - b[0]);
    const heap = [];
    const out = [];
    let k = 0, prev = 0;
    for (const x of xs) {
        while (k < sorted.length && sorted[k][0] <= x) {
            push(heap, [sorted[k][2], sorted[k][1]]);
            k++;
        }
        while (heap.length && heap[0][1] <= x) pop(heap);
        const cur = heap.length ? heap[0][0] : 0;
        if (cur !== prev) {
            out.push([x, cur]);
            prev = cur;
        }
    }
    return out;
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length).map(Number);
const n = data[0];
const tents = [];
for (let i = 0; i < n; i++) tents.push([data[1 + 3 * i], data[2 + 3 * i], data[3 + 3 * i]]);
const out = roofOutline(tents);
console.log([String(out.length)].concat(out.map((p) => p[0] + " " + p[1])).join("\n"));
