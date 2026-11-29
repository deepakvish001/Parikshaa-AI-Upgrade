const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const r = Number(data[0]);   // the runs and the balls bowled are already read
const bl = Number(data[1]);

// yahan likho: print the overs as overs.balls on one line, then the run rate with exactly 2 decimals
