const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the number of players is already read

// yahan likho: for each player i from 1 to n, run an inner loop over j from i + 1 to n and print i and j on one line, separated by a space
