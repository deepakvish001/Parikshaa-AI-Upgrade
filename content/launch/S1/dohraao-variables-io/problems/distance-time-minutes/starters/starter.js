const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const d = Number(data[0]);   // the distance in km and the speed in km/h are already read
const s = Number(data[1]);

// yahan likho: print the travel time in whole minutes, rounded to the nearest minute (a half rounds up)
