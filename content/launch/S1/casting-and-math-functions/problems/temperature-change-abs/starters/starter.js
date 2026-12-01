const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const m = Number(data[0]);   // the morning and the evening temperatures are already read
const e = Number(data[1]);

// yahan likho: find the size of the change (no sign) and the smaller reading, and print both on one line
