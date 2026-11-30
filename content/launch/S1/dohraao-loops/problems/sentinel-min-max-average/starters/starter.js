const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;     // Number(data[pos]) is the next number; pos++ moves on. The read loop is your job.
let total = 0;   // the sum of the trips before 1000001
let count = 0;   // how many trips came before 1000001
let lo, hi;      // the smallest and the biggest trip: start them from the first trip

// yahan likho: read the first trip and start lo and hi from it; then, while x is not 1000001, add x to total, count it, update lo and hi, and read the next x; print lo, hi and total / count with exactly 2 decimals
// for 2 decimals: (total / count).toFixed(2)
