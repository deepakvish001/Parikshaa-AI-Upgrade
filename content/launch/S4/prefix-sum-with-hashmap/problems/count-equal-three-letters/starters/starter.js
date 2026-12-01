const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]), s = data[1];   // s[0..n-1]: the winner of each event
// TODO: count the stretches where a, b and c appear equally often
console.log(0);
