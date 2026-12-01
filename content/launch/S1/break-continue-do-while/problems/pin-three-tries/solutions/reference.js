const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const p = Number(data[0]);
let tries = 0;
let a;
do {
    tries++;
    a = Number(data[tries]);
} while (a !== p && tries < 3);
if (a === p) {
    console.log("OPEN " + tries);
} else {
    console.log("BLOCKED");
}
