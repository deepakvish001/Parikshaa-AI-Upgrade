const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
// yahan likho: match i has x = data[2 * i + 1] and y = data[2 * i + 2]; print the total points
