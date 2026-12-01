const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const x = Number(data[0]);
const left = x - 1;    // about 2 * 10^9 at most: a Number holds it exactly
const right = x + 1;
console.log(left + " " + right);
