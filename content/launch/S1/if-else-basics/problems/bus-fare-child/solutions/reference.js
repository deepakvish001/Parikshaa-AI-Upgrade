const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const age = Number(data[0]);
const f = Number(data[1]);
let fare = f;
if (age < 12) {
    fare = Math.floor((f + 1) / 2);   // JS "/" keeps the fraction, so cut it
}
console.log(fare);
