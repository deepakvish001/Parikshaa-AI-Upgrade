const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
// n is at most 10^9 and the total at most about 3.5 * 10^9: a Number holds both exactly
const n = Number(data[0]);
// pass 1: count the digits on a copy
let t = n;
let k = 0;
while (t > 0) {
    k++;
    t = Math.floor(t / 10);
}
// pass 2: add each digit to the power k
t = n;
let total = 0;
while (t > 0) {
    const d = t % 10;
    let p = 1;
    for (let i = 0; i < k; i++) {
        p = p * d;
    }
    total = total + p;
    t = Math.floor(t / 10);
}
console.log(total === n ? "YES" : "NO");
