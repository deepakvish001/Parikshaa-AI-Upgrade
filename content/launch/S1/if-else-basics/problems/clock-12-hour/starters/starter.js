const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const h = Number(data[0]);   // the 24-hour time is already read: h is the hour, m is the minute
const m = Number(data[1]);

// yahan likho: find the 12-hour hour (h % 12, and 0 becomes 12), pick AM or PM, and print hh:mm AM/PM with 2 digits for hh and mm
