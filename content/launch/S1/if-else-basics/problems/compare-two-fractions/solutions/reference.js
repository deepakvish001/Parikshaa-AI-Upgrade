const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = BigInt(data[0]);
const b = BigInt(data[1]);
const c = BigInt(data[2]);
const d = BigInt(data[3]);
const left = a * d;          // BigInt keeps all 18 digits exact
const right = c * b;
if (left > right) {
    console.log("FIRST");
} else {
    if (right > left) {
        console.log("SECOND");
    } else {
        console.log("EQUAL");
    }
}
