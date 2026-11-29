const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // n is already read; the results are Number(data[1]), ..., Number(data[n])

// yahan likho: take day 1 as both the smallest and the largest so far, then use a for loop over days 2 to n
// to update them; print the smallest and the largest on one line, separated by a space
