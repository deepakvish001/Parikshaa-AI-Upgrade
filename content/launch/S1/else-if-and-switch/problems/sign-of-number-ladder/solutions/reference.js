const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = BigInt(data[0]);
if (n > 0n) {
    console.log("POSITIVE");
} else if (n < 0n) {
    console.log("NEGATIVE");
} else {
    console.log("ZERO");
}
