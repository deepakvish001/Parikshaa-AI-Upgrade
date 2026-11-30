const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const h1 = Number(data[0]), m1 = Number(data[1]), h2 = Number(data[2]), m2 = Number(data[3]);   // start time h1:m1 and end time h2:m2 are already read

// yahan likho: print the minutes from start to end; an earlier or equal end time is on the next day
