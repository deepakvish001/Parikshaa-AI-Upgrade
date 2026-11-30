const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let p = Number(data[0]);   // a Number keeps only about 15 to 16 correct digits
let q = Number(data[1]);
const temp = p;
p = q;
q = temp;
console.log(p + " " + q);
console.log(String(p + q));
