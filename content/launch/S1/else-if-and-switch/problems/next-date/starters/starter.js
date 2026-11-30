const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let d = Number(data[0]), m = Number(data[1]), y = Number(data[2]);   // day, month and year are already read

// yahan likho: use a switch with grouped cases for the days in month m (leap rule for February),
// then move to the next day, rolling over the month and the year when needed; print it as "d m y"
