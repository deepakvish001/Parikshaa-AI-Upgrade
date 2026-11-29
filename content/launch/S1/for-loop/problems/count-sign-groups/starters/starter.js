const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // how many score changes; the changes themselves are data[1] to data[n]

// yahan likho: with a for loop take each change (const x = Number(data[i])), count how many are positive, negative and zero, then print the 3 counts on one line in that order
