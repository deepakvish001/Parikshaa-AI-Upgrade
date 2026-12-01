const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]), b = Number(data[1]);   // Gang A's stretch is already read
const c = Number(data[2]), d = Number(data[3]);   // Gang B's stretch is already read

// yahan likho: decide if the 2 stretches share at least one point; print YES or NO
