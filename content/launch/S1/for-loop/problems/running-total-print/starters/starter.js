const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // how many hours; the changes themselves are data[1] to data[n]

// yahan likho: with a for loop take each change (const x = Number(data[i])), add it to a running total, and print the total after each hour, one per line
