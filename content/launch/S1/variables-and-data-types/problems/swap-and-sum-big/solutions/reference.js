const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let p = BigInt(data[0]);   // 10^18 is more than 2^53, so a Number would lose digits
let q = BigInt(data[1]);
const temp = p;
p = q;
q = temp;
console.log(p.toString() + " " + q.toString());
const total = p + q;
console.log(total.toString());
