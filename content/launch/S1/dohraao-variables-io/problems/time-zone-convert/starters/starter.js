const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const hh = Number(data[0]);   // the IST hour, the IST minute and the offset in minutes are already read
const mm = Number(data[1]);
const d = Number(data[2]);

// yahan likho: find the new clock time, wrap it round the day, and print it as hh:mm with 2 digits each
