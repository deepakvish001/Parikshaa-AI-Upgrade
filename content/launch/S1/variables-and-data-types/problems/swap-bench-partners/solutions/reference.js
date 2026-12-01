const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let bench1 = Number(data[0]);
let bench2 = Number(data[1]);
const temp = bench1;
bench1 = bench2;
bench2 = temp;
console.log(bench1 + " " + bench2);
