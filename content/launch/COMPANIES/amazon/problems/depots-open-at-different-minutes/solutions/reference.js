function serveCounts(grid, r, c, t) {
    const R = grid.length, C = grid[0].length, k = t.length;
    const owner = new Int32Array(R * C).fill(-1), when = new Int32Array(R * C);
    const total = new Array(k).fill(0);
    const order = t.map((_, i) => i).sort((a, b) => t[a] - t[b] || a - b);
    let front = [], now = 0, p = 0;
    const dx = [1, -1, 0, 0], dy = [0, 0, 1, -1];
    const offer = (v, who, at, into) => {
        if (owner[v] < 0) {
            owner[v] = who;
            when[v] = at;
            into.push(v);
        } else if (when[v] === at && who < owner[v]) {
            owner[v] = who;
        }
    };
    while (front.length || p < k) {
        if (!front.length) {
            now = t[order[p]];
            for (; p < k && t[order[p]] === now; p++) {
                const i = order[p];
                offer((r[i] - 1) * C + c[i] - 1, i, now, front);
            }
            continue;
        }
        const nxt = [];
        for (const cell of front) {
            const me = owner[cell];
            total[me]++;
            for (let d = 0; d < 4; d++) {
                const x = Math.floor(cell / C) + dx[d], y = cell % C + dy[d];
                if (x >= 0 && x < R && y >= 0 && y < C && grid[x][y] === ".") offer(x * C + y, me, now + 1, nxt);
            }
        }
        now++;
        for (; p < k && t[order[p]] === now; p++) {
            const i = order[p];
            offer((r[i] - 1) * C + c[i] - 1, i, now, nxt);
        }
        front = nxt;
    }
    return total;
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const R = Number(data[0]), k = Number(data[2]);
const grid = data.slice(3, 3 + R);
const r = [], c = [], t = [];
for (let i = 0; i < k; i++) {
    r.push(Number(data[3 + R + 3 * i]));
    c.push(Number(data[4 + R + 3 * i]));
    t.push(Number(data[5 + R + 3 * i]));
}
console.log(serveCounts(grid, r, c, t).join(" "));
