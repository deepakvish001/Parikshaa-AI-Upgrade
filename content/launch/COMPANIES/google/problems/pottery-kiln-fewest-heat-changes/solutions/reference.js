function fewestChanges(n, heat, rules) {
    const after = Array.from({ length: n + 1 }, () => []);
    const waiting = new Array(n + 1).fill(0);
    for (const [a, b] of rules) {
        after[a].push(b);
        waiting[b]++;
    }
    const order = [], low = [0], high = [0];
    for (let j = 1; j <= n; j++) {
        if (waiting[j] === 0) order.push(j);
        low.push(heat[j] === 1 ? 0 : 1);
        high.push(heat[j] === 2 ? 0 : 1);
    }
    for (let at = 0; at < order.length; at++) {
        const job = order[at];
        for (const nxt of after[job]) {
            const step = heat[job] === heat[nxt] ? 0 : 1;
            low[nxt] = Math.max(low[nxt], low[job] + step);
            high[nxt] = Math.max(high[nxt], high[job] + step);
            if (--waiting[nxt] === 0) order.push(nxt);
        }
    }
    if (order.length < n) return -1;
    let a = 0, b = 0;
    for (let j = 1; j <= n; j++) {
        a = Math.max(a, low[j]);
        b = Math.max(b, high[j]);
    }
    return Math.min(a, b);
}

function main() {
    const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
    const n = data[0], m = data[1];
    const heat = [0].concat(data.slice(2, 2 + n));
    const rules = [];
    for (let k = 0; k < m; k++) rules.push([data[2 + n + 2 * k], data[3 + n + 2 * k]]);
    console.log(String(fewestChanges(n, heat, rules)));
}

main();
