const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);   // the number of toffees is already read
const s = Number(data[1]);   // the number of students is already read

const each = Math.floor(t / s);
const left = t - each * s;
console.log("Each: " + each);
console.log("Left: " + left);
