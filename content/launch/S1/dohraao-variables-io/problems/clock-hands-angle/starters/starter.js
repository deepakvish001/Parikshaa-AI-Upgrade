const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const h = Number(data[0]);   // the hour (0 to 23) and the minute are already read
const m = Number(data[1]);

// yahan likho: print the smaller angle between the 2 hands in degrees, with exactly 1 decimal (like 22.5 or 90.0)
