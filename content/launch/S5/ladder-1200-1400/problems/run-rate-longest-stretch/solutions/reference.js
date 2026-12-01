// Subtract the target from every match day: a stretch has average >= target exactly when its sum of
// (r - target) is >= 0, that is, when P[j] >= P[i] for prefix sums P. We want the widest such pair
// i < j. Only prefix positions lower than everything before them can be the best start; they form
// a falling stack. Then j walks from the right end and pops every start it can use.
// Prefix sums stay within 10^10 in size, far below 2^53, so plain numbers are exact.
function longestStretch(r, target) {
    const n = r.length;
    const p = new Float64Array(n + 1);
    for (let i = 0; i < n; i++) p[i + 1] = p[i] + r[i] - target;
    const st = new Int32Array(n + 1);
    let top = 0, best = 0;
    for (let i = 0; i <= n; i++) if (top === 0 || p[i] < p[st[top - 1]]) st[top++] = i;
    for (let j = n; j >= 1; j--) {
        while (top > 0 && p[st[top - 1]] <= p[j]) {
            const i = st[--top];
            if (j - i > best) best = j - i;
        }
    }
    return best;
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length).map(Number);
const n = data[0], target = data[1];
console.log(String(longestStretch(data.slice(2, 2 + n), target)));
