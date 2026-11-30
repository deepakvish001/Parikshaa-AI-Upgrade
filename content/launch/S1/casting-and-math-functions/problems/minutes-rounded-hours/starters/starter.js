const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const m = Number(data[0]);   // the total minutes are already read

// yahan likho: round m minutes to the nearest whole hour (30 minutes rounds up) and print it
