function tri(m) {
    return m > 0 ? (m * (m + 1)) / 2 : 0;
}

function upTo(left, right, k) {
    return tri(k) - tri(k - left) - tri(k - right) + tri(k - left - right);
}

function totalSpeed(a, lo, hi) {
    const n = a.length;
    const st = [];
    let total = 0n;
    for (let i = 0; i <= n; i++) {
        while (st.length && (i === n || a[st[st.length - 1]] >= a[i])) {
            const j = st.pop();
            const left = j - (st.length ? st[st.length - 1] : -1);
            const right = i - j;
            const ways = upTo(left, right, hi) - upTo(left, right, lo - 1);
            total += BigInt(a[j]) * BigInt(ways);
        }
        st.push(i);
    }
    return total;
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
console.log(String(totalSpeed(data.slice(3, 3 + data[0]), data[1], data[2])));
