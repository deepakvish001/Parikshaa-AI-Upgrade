const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]);   // the 2 heights in cm are already read
const b = Number(data[1]);

// yahan likho: find how many cm apart the 2 heights are (never negative) and print it
