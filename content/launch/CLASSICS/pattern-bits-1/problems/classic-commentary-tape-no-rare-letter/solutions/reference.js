function solve(s, k, left, right, best) {
    const count = {};
    for (let i = left; i < right; i++) count[s[i]] = (count[s[i]] || 0) + 1;
    if (Object.values(count).every((v) => v >= k)) {
        if (right - left > best[0]) {
            best[0] = right - left;
            best[1] = left + 1;
        }
        return;
    }
    let begin = left;
    for (let i = left; i <= right; i++) {
        if (i === right || count[s[i]] < k) {
            if (i - begin >= k) solve(s, k, begin, i, best);
            begin = i + 1;
        }
    }
}

// Return [length, start] of the longest clip whose letters all occur at least k times, [0, 0] if none.
function longestClip(s, k) {
    const best = [0, 0];
    if (s.length >= k) solve(s, k, 0, s.length, best);
    return best;
}

function main() {
    const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
    console.log(longestClip(data[2], Number(data[1])).join(" "));
}

main();
