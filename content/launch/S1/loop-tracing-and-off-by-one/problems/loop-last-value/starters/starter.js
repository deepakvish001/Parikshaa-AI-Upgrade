const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]), b = Number(data[1]), k = Number(data[2]);   // a, b and k are already read

// yahan likho: run for (i = a; i < b; i += k), count the rounds and remember the last i inside the body;
// print the count and the last i, or the count 0 and NONE
