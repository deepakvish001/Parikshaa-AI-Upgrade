const [a, b] = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
// yahan likho: print STAR or NO
