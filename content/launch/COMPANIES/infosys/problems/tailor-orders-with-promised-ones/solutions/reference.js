function push(h, v) {
    let i = h.length;
    h.push(v);
    while (i > 0 && h[(i - 1) >> 1] < v) { h[i] = h[(i - 1) >> 1]; i = (i - 1) >> 1; }
    h[i] = v;
}

function pop(h) {
    const top = h[0], v = h.pop();
    if (h.length === 0) return top;
    let i = 0;
    while (2 * i + 1 < h.length) {
        let c = 2 * i + 1;
        if (c + 1 < h.length && h[c + 1] > h[c]) c++;
        if (h[c] <= v) break;
        h[i] = h[c];
        i = c;
    }
    h[i] = v;
    return top;
}

function planOrders(n, d, D, m) {
    const order = [...Array(n).keys()].sort((a, b) => D[a] - D[b]);
    const free = [];
    let time = 0, accepted = 0;
    for (const i of order) {
        time += d[i];
        accepted++;
        if (!m[i]) push(free, d[i]);
        while (time > D[i]) {
            if (free.length === 0) return null;
            time -= pop(free);
            accepted--;
        }
    }
    return [accepted, time];
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).map(Number);
const n = data[0], d = [], D = [], m = [];
for (let i = 0; i < n; i++) { d.push(data[1 + 3 * i]); D.push(data[2 + 3 * i]); m.push(data[3 + 3 * i]); }
const ans = planOrders(n, d, D, m);
console.log(ans === null ? "-1" : ans[0] + " " + ans[1]);
