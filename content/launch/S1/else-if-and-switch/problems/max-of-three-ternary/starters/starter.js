const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]), b = Number(data[1]), c = Number(data[2]);   // the 3 numbers are already read

// yahan likho: use the ternary operator to find the largest of a, b and c, and print it
