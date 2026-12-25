// parent[v], len[v] for v = 2..n and reach[v] for v = 1..n. Return the counts for villages 1..n.
function bellsHeard(n, parent, len, reach) {
    const kids = Array.from({ length: n + 1 }, () => []);
    for (let v = 2; v <= n; v++) kids[parent[v]].push(v);
    const dist = new Float64Array(n + 1), order = [1];
    for (let i = 0; i < order.length; i++) {
        for (const c of kids[order[i]]) {
            dist[c] = dist[order[i]] + len[c];
            order.push(c);
        }
    }
    const far = dist.slice(1).sort();
    const below = (value, orEqual) => {
        let low = 0, high = n;
        while (low < high) {
            const mid = (low + high) >> 1;
            if (far[mid] < value || (orEqual && far[mid] === value)) low = mid + 1;
            else high = mid;
        }
        return low;
    };
    const tree = new Int32Array(n + 1), slot = new Int32Array(n + 1), answer = new Array(n).fill(0), stack = [1];
    let active = 0;
    while (stack.length > 0) {
        const v = stack.pop();
        if (v < 0) {
            active--;
            for (let i = slot[-v]; i <= n; i += i & -i) tree[i]--;
            continue;
        }
        if (reach[v] >= 0) {
            slot[v] = below(dist[v] + reach[v], true);
            active++;
            for (let i = slot[v]; i <= n; i += i & -i) tree[i]++;
            stack.push(-v);
        }
        let shortOnes = 0;
        for (let i = below(dist[v], false); i > 0; i &= i - 1) shortOnes += tree[i];
        answer[v - 1] = active - shortOnes;
        for (const c of kids[v]) stack.push(c);
    }
    return answer;
}

function main() {
    const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
    const n = data[0];
    const parent = [0, 0].concat(data.slice(1, n));
    const len = [0, 0].concat(data.slice(n, 2 * n - 1));
    const reach = [0].concat(data.slice(2 * n - 1));
    console.log(bellsHeard(n, parent, len, reach).join(" "));
}

main();
