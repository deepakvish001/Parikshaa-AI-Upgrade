const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;     // Number(data[pos]) is the next number; pos++ moves on. The read loop is your job.
let total = 0;   // the sum of the numbers before the 0
let count = 0;   // how many numbers came before the 0

// yahan likho: read numbers in a while loop until you read the 0; add and count every number before it (not the 0), then print total and count
