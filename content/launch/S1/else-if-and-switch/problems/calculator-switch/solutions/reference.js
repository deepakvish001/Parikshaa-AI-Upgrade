const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = BigInt(data[0]), op = data[1], b = BigInt(data[2]);
let ans;
if ((op === "/" || op === "%") && b === 0n) {
    ans = "ERROR";
} else {
    let res = 0n;
    switch (op) {
        case "+": res = a + b; break;
        case "-": res = a - b; break;
        case "*": res = a * b; break;
        case "/": res = a / b; break;     // BigInt division cuts toward zero, like C
        case "%": res = a % b; break;     // and the remainder has the sign of a
    }
    ans = res.toString();
}
console.log(ans);
