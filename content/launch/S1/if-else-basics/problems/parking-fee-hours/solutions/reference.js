const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const m = Number(data[0]);
let fee;
if (m <= 60) {
    fee = 20;
} else {
    const extra = m - 60;
    const hours = Math.floor((extra + 59) / 60);   // JS "/" keeps the fraction, so cut it
    fee = 20 + hours * 10;
}
console.log(fee);
