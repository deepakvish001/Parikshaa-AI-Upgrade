const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const x = Number(data[0]);
const y = Number(data[1]);
let q;
if (x > 0) {
    if (y > 0) {
        q = 1;
    } else {
        q = 4;
    }
} else {
    if (y > 0) {
        q = 2;
    } else {
        q = 3;
    }
}
console.log(q);
