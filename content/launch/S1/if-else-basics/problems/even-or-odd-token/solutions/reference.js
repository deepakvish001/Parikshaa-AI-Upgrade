const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
if (n % 2 === 0) {           // -15 % 2 is -1 in JavaScript, so test 0, not 1
    console.log("EVEN");
} else {
    console.log("ODD");
}
