const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const l = Number(data[0]);   // the length and the width are already read
const w = Number(data[1]);

// yahan likho: find the area and the perimeter, then print them with a space between
