const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]), b = Number(data[1]);   // the start floor a and the end floor b are already read

// yahan likho: print every floor from a to b, both included, on one line with a space between them
// (the lift may go up or down)
