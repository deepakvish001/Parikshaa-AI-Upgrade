const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const s = data[0], p = data[1];
const r = Number(data[2]);
const n = s.length, m = p.length;
// when[i]: the wipe that erases position i (0-based), 1..r; r + 1 if never wiped
const when = new Int32Array(n).fill(r + 1);
for (let t = 1; t <= r; t++) when[Number(data[2 + t]) - 1] = t;

// After the first k wipes, can p still be read from the letters that are left?
function hidden(k) {
    let j = 0;
    for (let i = 0; i < n; i++) {
        if (when[i] > k && s.charCodeAt(i) === p.charCodeAt(j)) {
            j++;
            if (j === m) return true;
        }
    }
    return false;
}

let lo = 0, hi = r, ans = -1;
while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (hidden(mid)) {
        ans = mid;
        lo = mid + 1;
    } else {
        hi = mid - 1;
    }
}
process.stdout.write(ans + "\n");
