const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let n = Number(data[0]);   // n is already read

// yahan likho: while n is not 1, halve it if it is even, else make it 3 * n + 1, and count each move;
// then print the count
