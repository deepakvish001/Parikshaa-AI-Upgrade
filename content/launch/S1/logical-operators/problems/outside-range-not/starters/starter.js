const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const x = Number(data[0]);   // the truck position and the camera stretch are already read
const lo = Number(data[1]);
const hi = Number(data[2]);

// yahan likho: print YES if x is NOT inside lo..hi (use ! around the inside test), else print NO
