const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]);   // the first ticket number is already read
const b = Number(data[1]);   // the last ticket number is already read
const k = Number(data[2]);   // the lucky number is already read

// yahan likho: use a for loop over every ticket number from a to b and count the ones divisible by k; print the count
