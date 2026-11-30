const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]);
const b = Number(data[1]);
let count = 0;
for (let i = a; i <= b; i++) {
    let t = i;
    let rev = 0;
    while (t > 0) {
        rev = rev * 10 + (t % 10);
        t = Math.floor(t / 10);   // JavaScript division gives a fraction: cut it with Math.floor
    }
    if (rev === i) {
        count++;
    }
}
console.log(count);
