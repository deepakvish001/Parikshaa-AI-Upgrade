const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = BigInt(data[0]);
const b = BigInt(data[1]);
const p = a * b;             // BigInt keeps the product exact
if (p > 0n) {
    console.log("POSITIVE");
} else {
    if (p < 0n) {
        console.log("NEGATIVE");
    } else {
        console.log("ZERO");
    }
}
