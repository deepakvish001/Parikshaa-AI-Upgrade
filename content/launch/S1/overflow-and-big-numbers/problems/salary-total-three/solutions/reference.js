const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const salem = Number(data[0]);
const hosur = Number(data[1]);
const trichy = Number(data[2]);
const total = salem + hosur + trichy;   // at most 6 * 10^9, far below 2^53 - 1: a Number holds it exactly
console.log(String(total));
