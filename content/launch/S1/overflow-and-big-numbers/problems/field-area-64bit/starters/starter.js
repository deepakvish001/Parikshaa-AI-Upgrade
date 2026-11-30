const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const length = Number(data[0]);   // the field's sides are already read (the area is at most 10^12: a Number holds it exactly)
const width = Number(data[1]);

// yahan likho: multiply length and width, then print the area
