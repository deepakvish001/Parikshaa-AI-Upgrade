const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const m = Number(data[0]);   // marks, family income and the sports flag are already read
const y = Number(data[1]);
const s = Number(data[2]);

// yahan likho: print ELIGIBLE if (m >= 85 and y <= 250000) or (s is 1 and m >= 60), else print NOT ELIGIBLE
