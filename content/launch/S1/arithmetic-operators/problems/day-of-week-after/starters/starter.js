const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const d = Number(data[0]);   // today's day number and the number of days are already read
const n = Number(data[1]);

// yahan likho: find the day number after n days and print it
