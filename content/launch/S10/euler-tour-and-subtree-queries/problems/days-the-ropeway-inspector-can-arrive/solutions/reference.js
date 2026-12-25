// parent[u] for u = 2..n. Return the possible day numbers of station v, smallest first.
function arrivalDays(n, parent, v) {
    const kids = Array.from({ length: n + 1 }, () => []);
    for (let u = 2; u <= n; u++) kids[parent[u]].push(u);
    const order = [1], size = new Int32Array(n + 1).fill(1), many = new Int32Array(n + 1);
    for (let i = 0; i < order.length; i++) for (const c of kids[order[i]]) order.push(c);
    for (let i = n - 1; i > 0; i--) size[parent[order[i]]] += size[order[i]];
    let before = 0;
    for (let at = v; at !== 1; at = parent[at]) {
        for (const c of kids[parent[at]]) if (c !== at) many[size[c]]++;
        before++;
    }
    const reach = new Uint32Array((n >>> 5) + 1);
    reach[0] = 1;
    for (let s = 1; s <= n; s++) {
        for (let left = many[s], part = 1; left > 0; part *= 2) {
            const take = Math.min(part, left);
            const shift = s * take, words = shift >>> 5, bits = shift & 31;
            for (let i = reach.length - 1; i >= words; i--) {
                let moved = reach[i - words] << bits;
                if (bits !== 0 && i > words) moved |= reach[i - words - 1] >>> (32 - bits);
                reach[i] |= moved;
            }
            left -= take;
        }
    }
    const days = [];
    for (let i = 0; i < n; i++) if ((reach[i >>> 5] >>> (i & 31)) & 1) days.push(before + 1 + i);
    return days;
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], v = data[1];
const parent = [0, 0].concat(data.slice(2, n + 1));
console.log(arrivalDays(n, parent, v).join(" "));
