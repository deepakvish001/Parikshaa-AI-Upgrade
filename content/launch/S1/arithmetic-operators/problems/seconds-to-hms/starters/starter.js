const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const s = Number(data[0]);   // the practice time in seconds is already read

// yahan likho: find the hours, the minutes and the seconds left, then print them on one line
