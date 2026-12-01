// Backtracking in increasing order, so the ways come out in dictionary order. A branch is kept
// only if it can still be finished: r numbers taken from v, v + 1, ..., n can make exactly every
// total between the r smallest (v + ... + v + r - 1) and the r largest (n - r + 1 + ... + n).
function firstWays(n, k, s, m) {
    const ways = [];
    const path = [];
    function pick(start, r, rem) {
        if (r === 0) {
            ways.push(path.slice());
            return;
        }
        for (let v = start; v <= n - r + 1; v++) {
            const low = r * v + (r * (r - 1)) / 2;
            if (low > rem) break;
            const high = v + (r - 1) * n - ((r - 1) * (r - 2)) / 2;
            if (high < rem) continue;
            path.push(v);
            pick(v + 1, r - 1, rem - v);
            path.pop();
            if (ways.length === m) return;
        }
    }
    pick(1, k, s);
    return ways;
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length).map(Number);
const t = data[0];
const out = [];
for (let q = 0; q < t; q++) {
    const [n, k, s, m] = data.slice(1 + 4 * q, 5 + 4 * q);
    const ways = firstWays(n, k, s, m);
    out.push(String(ways.length));
    for (const w of ways) out.push(w.join(" "));
}
console.log(out.join("\n"));
