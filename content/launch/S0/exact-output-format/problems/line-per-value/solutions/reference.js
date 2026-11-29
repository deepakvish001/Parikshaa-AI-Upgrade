const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const f1 = data[0];
const f2 = data[1];
const f3 = data[2];
console.log(f1);
console.log(f2);
console.log(f3);
console.log(f1 + " " + f2 + " " + f3);
