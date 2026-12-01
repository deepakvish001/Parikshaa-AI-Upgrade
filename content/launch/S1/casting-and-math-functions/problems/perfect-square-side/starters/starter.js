const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]);   // the area of the square plot is already read (at most 10^12, safe in a JS number)

// yahan likho: find the side, the square root of a, as a whole number (round the sqrt, do not just cut it), and print it
