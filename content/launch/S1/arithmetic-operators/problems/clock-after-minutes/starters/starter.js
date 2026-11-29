const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const h = Number(data[0]);   // the clock time and the wait are already read
const m = Number(data[1]);
const k = Number(data[2]);

// yahan likho: find the new hour and minute, then print them with a space between
