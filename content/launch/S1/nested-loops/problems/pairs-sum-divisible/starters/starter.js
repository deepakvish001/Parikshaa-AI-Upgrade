const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the number of boxes is already read
const k = Number(data[1]);   // the number of children is already read

// yahan likho: set a counter to 0 once; for each box i from 1 to n, run an inner loop over j from i + 1 to n and add 1 when (i + j) % k == 0; print the counter after both loops
