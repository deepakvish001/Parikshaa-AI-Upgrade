const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const t = data[0];
// yahan likho: student i has b = data[2 * i + 1] and m = data[2 * i + 2]; print one line for each
