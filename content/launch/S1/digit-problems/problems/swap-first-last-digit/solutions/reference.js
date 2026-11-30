const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
// the answer is below 10^10, far under 2^53, so a Number is exact; Math.floor does integer division
const n = Number(data[0]);
let k = 0;
let t = n;
while (t > 0) {
    k++;
    t = Math.floor(t / 10);
}
let p = 1;
for (let i = 1; i < k; i++) {
    p = p * 10;
}
let ans;
if (k === 1) {
    ans = n;
} else {
    const first = Math.floor(n / p);
    const last = n % 10;
    const middle = Math.floor((n % p) / 10);
    ans = last * p + middle * 10 + first;
}
console.log(ans);
