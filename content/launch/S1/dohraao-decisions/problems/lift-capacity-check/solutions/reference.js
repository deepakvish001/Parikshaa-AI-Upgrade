const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const p = Number(data[0]), w = Number(data[1]);
if (p <= 8 && w <= 680) {
    console.log("OK");
} else {
    console.log("OVERLOAD");
}
