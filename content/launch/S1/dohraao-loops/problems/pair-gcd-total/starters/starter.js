const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the largest room side is already read

// yahan likho: loop i from 1 to n, and inside it j from i + 1 to n; copy i and j into a and b, run Euclid's loop (r = a % b, a = b, b = r until b is 0), add a to a total, and print the total after both loops
