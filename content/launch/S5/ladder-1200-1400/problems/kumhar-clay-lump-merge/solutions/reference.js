// Weights stay below 10^6 * 2^17, about 1.3 * 10^11, far under 2^53, so plain numbers are exact.
// The row left of the current lump never has two equal neighbours, so the leftmost equal pair is
// always "the newest lump and the one just before it". A stack keeps that left part.
function kneadAll(w) {
    const st = [];
    for (const x of w) {
        st.push(x);
        while (st.length >= 2 && st[st.length - 1] === st[st.length - 2]) {
            const top = st.pop();
            st[st.length - 1] = top * 2;
        }
    }
    return st;
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length);
const n = Number(data[0]);
const w = [];
for (let i = 0; i < n; i++) w.push(Number(data[1 + i]));
const res = kneadAll(w);
console.log(res.length + "\n" + res.join(" "));
