const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const m = Number(data[0]), y = Number(data[1]);   // the month and the year are already read

// yahan likho: switch on m with grouped cases (31-day months, 30-day months, February with the leap rule); print the days
