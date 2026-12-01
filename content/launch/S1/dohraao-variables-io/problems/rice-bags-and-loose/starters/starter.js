const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const g = Number(data[0]);   // the total rice in grams and the bag size are already read (g stays below 2^53 - 1)
const b = Number(data[1]);

// yahan likho: find the full bags and the loose grams, and print them on one line
