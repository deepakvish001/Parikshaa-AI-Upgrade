const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const oldScore = Number(data[0]);
const newScore = Number(data[1]);   // both scores are already read

// yahan likho: put oldScore in a variable score, print it, then change score to newScore and print it again
