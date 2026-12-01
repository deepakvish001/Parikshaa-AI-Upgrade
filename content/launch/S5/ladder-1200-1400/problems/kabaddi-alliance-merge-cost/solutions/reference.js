// Greedy: a team that is not stronger than its two neighbours (a local minimum) should join the
// weaker of its two neighbours first, paying its strength times that neighbour's strength; after
// that it never matters again. A stack of strengths that fall from bottom to top finds every such
// team in one pass. The total can reach 10^17, above 2^53, so it is a BigInt; each product is at
// most 10^12, exact as a plain number.
function leastPrize(a) {
    const st = [];
    let total = 0n;
    for (const x of a) {
        while (st.length && st[st.length - 1] <= x) {
            const mid = st.pop();
            const nb = st.length ? Math.min(st[st.length - 1], x) : x;
            total += BigInt(mid * nb);
        }
        st.push(x);
    }
    while (st.length > 1) {
        const mid = st.pop();
        total += BigInt(mid * st[st.length - 1]);
    }
    return total;
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length).map(Number);
const n = data[0];
console.log(leastPrize(data.slice(1, 1 + n)).toString());
