const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const ticket = Number(data[0]);   // at most 10^15, below 2^53, so Number is exact
const name = data[1];
console.log(name + " holds ticket " + ticket);
