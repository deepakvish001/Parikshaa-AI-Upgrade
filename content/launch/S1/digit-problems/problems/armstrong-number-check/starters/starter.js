const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the club number is already read (at most 10^9, so a Number is exact)

// yahan likho: count the digits k of n on a copy (Math.floor(t / 10) drops a digit); then add each digit to the power k (multiply in a loop); print YES if the total equals n, else NO
