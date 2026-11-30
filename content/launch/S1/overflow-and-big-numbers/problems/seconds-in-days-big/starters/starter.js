const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const days = Number(data[0]);   // the number of days is already read (the answer is below 10^14: a Number holds it exactly)

// yahan likho: multiply days by 86400 (the seconds in one day), then print the result
