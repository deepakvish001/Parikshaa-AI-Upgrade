// Greedy from the left: the leftmost dark diya can only be fixed by a press that starts at it.
// Presses never need to repeat (two presses on the same block cancel), and their order does not
// matter. q[head..tail) holds the starts of the presses that still cover the current diya.
function fewestFlips(s, k) {
    const n = s.length;
    const q = new Int32Array(n);
    let head = 0, tail = 0, presses = 0;
    for (let i = 0; i < n; i++) {
        if (tail > head && q[head] + k <= i) head++;
        const lit = (s[i] === "1") !== ((tail - head) % 2 === 1);
        if (!lit) {
            if (i + k > n) return -1;
            q[tail++] = i;
            presses++;
        }
    }
    return presses;
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length);
const k = Number(data[1]);
console.log(String(fewestFlips(data[2], k)));
