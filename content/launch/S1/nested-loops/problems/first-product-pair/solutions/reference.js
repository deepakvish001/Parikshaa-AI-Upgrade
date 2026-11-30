const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const t = Number(data[1]);
let found = false;
let ra = 0, rb = 0;
for (let a = 1; a <= n; a++) {
    for (let b = a; b <= n; b++) {
        if (a * b === t) {
            found = true;
            ra = a;
            rb = b;
            break;
        }
    }
    if (found) {
        break;
    }
}
console.log(found ? ra + " " + rb : "NONE");
