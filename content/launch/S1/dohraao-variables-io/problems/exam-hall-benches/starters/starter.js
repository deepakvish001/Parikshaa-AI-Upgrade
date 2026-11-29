const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the number of students is already read

// yahan likho: print the benches needed on line 1 and the rooms needed on line 2
