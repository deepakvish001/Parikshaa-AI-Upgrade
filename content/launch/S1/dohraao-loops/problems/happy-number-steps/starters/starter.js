const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let n = Number(data[0]);   // n is already read

// yahan likho: until n is 1 or 4, replace n by the sum of the squares of its digits and count the steps;
// then print HAPPY or SAD and the count
