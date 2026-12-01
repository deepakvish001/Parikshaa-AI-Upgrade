const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = data[0];   // the 2 moves (each R, P or S) are already read
const b = data[1];

// yahan likho: print FIRST if the first move wins, SECOND if the second move wins, or DRAW if both moves are the same
