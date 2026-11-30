const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const age = Number(data[0]);   // the age and the full fare are already read
const f = Number(data[1]);

// yahan likho: start with the full fare; if age is below 12, change it to half the fare rounded up, Math.floor((f + 1) / 2); then print it
