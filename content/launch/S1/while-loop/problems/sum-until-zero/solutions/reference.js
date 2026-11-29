const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
let total = 0;
let count = 0;
let x = Number(data[pos]);
pos++;
while (x !== 0) {
    total += x;
    count++;
    x = Number(data[pos]);
    pos++;
}
console.log(total + " " + count);
