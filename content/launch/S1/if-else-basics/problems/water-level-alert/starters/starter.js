const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const L = Number(data[0]);   // the water level and the danger mark are already read
const D = Number(data[1]);

// yahan likho: if L is above D, print ALERT and then L - D; else print SAFE and then D - L (each on its own line)
