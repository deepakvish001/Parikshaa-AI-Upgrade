const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const f1 = data[0];   // the 3 fruit names are already read
const f2 = data[1];
const f3 = data[2];

// yahan likho: print each fruit on its own line, then all 3 on one line
