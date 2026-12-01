const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]);   // the admit card flag and the photo ID flag are already read
const p = Number(data[1]);

// yahan likho: if a is 1 and p is 1, print ALLOWED; else print NOT ALLOWED
