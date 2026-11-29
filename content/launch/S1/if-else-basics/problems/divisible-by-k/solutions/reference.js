const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = BigInt(data[0]);   // a can pass 2^53 - 1, so BigInt
const k = BigInt(data[1]);
if (a % k === 0n) {
    console.log("YES");
} else {
    console.log("NO");
}
