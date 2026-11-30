const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // n is already read; the marks are Number(data[1]), ..., Number(data[n])

// yahan likho: use a for loop over i = 1 to n to add the marks to a total that starts at 0;
// then print (total / n).toFixed(2)
