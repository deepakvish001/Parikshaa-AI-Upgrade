const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = data[0];    // the first beat is already read
const b = data[1];    // the second beat is already read

console.log(`${a} ${b} ${a}`);
console.log(`${a}-${b}`);
