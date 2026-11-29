const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let x = Number(data[0]);     // a Number is exact far beyond 2147483648
if (x < 0) {
    x = -x;
}
console.log(String(x));
