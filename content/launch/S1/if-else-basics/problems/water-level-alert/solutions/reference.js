const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const L = Number(data[0]);
const D = Number(data[1]);
if (L > D) {
    console.log("ALERT");
    console.log(L - D);
} else {
    console.log("SAFE");
    console.log(D - L);
}
