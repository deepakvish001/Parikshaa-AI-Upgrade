// Answer the visitors in order of arrival time. Shows that have started wait in a min-heap keyed by
// length; a show that has already ended is thrown away only when it reaches the top (lazy deletion).
// All values stay below 2^53, so plain numbers are exact.
function heapPush(h, item) {
    h.push(item);
    let i = h.length - 1;
    while (i > 0) {
        const p = (i - 1) >> 1;
        if (h[p][0] <= h[i][0]) break;
        [h[p], h[i]] = [h[i], h[p]];
        i = p;
    }
}

function heapPop(h) {
    const last = h.pop();
    if (h.length === 0) return;
    h[0] = last;
    let i = 0;
    for (;;) {
        const a = 2 * i + 1, b = a + 1;
        let m = i;
        if (a < h.length && h[a][0] < h[m][0]) m = a;
        if (b < h.length && h[b][0] < h[m][0]) m = b;
        if (m === i) break;
        [h[m], h[i]] = [h[i], h[m]];
        i = m;
    }
}

function shortestShows(shows, times) {
    const order = times.map((_, j) => j).sort((a, b) => times[a] - times[b]);
    const sorted = shows.slice().sort((a, b) => a[0] - b[0]);
    const ans = new Array(times.length).fill(-1);
    const heap = [];
    let k = 0;
    for (const j of order) {
        const t = times[j];
        while (k < sorted.length && sorted[k][0] <= t) {
            heapPush(heap, [sorted[k][1] - sorted[k][0] + 1, sorted[k][1]]);
            k++;
        }
        while (heap.length && heap[0][1] < t) heapPop(heap);
        ans[j] = heap.length ? heap[0][0] : -1;
    }
    return ans;
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length).map(Number);
const n = data[0], q = data[1];
const shows = [];
for (let i = 0; i < n; i++) shows.push([data[2 + 2 * i], data[3 + 2 * i]]);
const times = data.slice(2 + 2 * n, 2 + 2 * n + q);
console.log(shortestShows(shows, times).join("\n"));
