const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the number of days is already read; the step counts are data[1] to data[n]

// yahan likho: keep the step count of the day before in prev; for days i = 2 to n compare Number(data[i]) with prev and break at the first match; print that day i, or NONE
