const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const x = Number(data[0]);   // the cone's position is already read
const y = Number(data[1]);

// yahan likho: if x > 0, check y (quadrant 1 or 4); else check y (quadrant 2 or 3); print the quadrant
