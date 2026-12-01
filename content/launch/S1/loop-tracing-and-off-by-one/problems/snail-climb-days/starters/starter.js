const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
// h can be 10^18, more than 2^53, so the values are read as BigInt
const h = BigInt(data[0]);   // the depth of the well is already read
const u = BigInt(data[1]);   // the climb in one day is already read
const d = BigInt(data[2]);   // the slip in one night is already read

// yahan likho: find the day on which the snail gets out and print it
// (a day-by-day loop is too slow when h is 10^18: work out a formula)
