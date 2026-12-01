// Two pointers: for each right end r, move the left end l up while the run l..r costs too much.
// The cost is (tallest house in l..r) * (r - l + 1). dq[head..tail) holds indexes with falling
// heights, so the tallest house of the current run is always h[dq[head]].
// The budget can be up to 10^18, above 2^53, so it is read as a BigInt. A cost is at most
// 10^9 * 2 * 10^5 = 2 * 10^14, which is exact as a plain number; it is compared through BigInt.
function longestRun(h, budget) {
    const n = h.length;
    const dq = new Int32Array(n);
    let head = 0, tail = 0, l = 0;
    let bestLen = 0, bestStart = 0;
    for (let r = 0; r < n; r++) {
        while (tail > head && h[dq[tail - 1]] <= h[r]) tail--;
        dq[tail++] = r;
        while (l <= r && BigInt(h[dq[head]] * (r - l + 1)) > budget) {
            if (dq[head] === l) head++;
            l++;
        }
        if (r - l + 1 > bestLen) {
            bestLen = r - l + 1;
            bestStart = l + 1;
        }
    }
    return [bestLen, bestStart];
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length);
const n = Number(data[0]);
const budget = BigInt(data[1]);
const h = [];
for (let i = 0; i < n; i++) h.push(Number(data[2 + i]));
console.log(longestRun(h, budget).join(" "));
