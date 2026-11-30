const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const p = Number(data[0]);   // the right PIN is already read; the tries are Number(data[1]), Number(data[2]), ...

// yahan likho: tries = 0; do { tries++, read a try } while (it is wrong and tries < 3); after the loop print OPEN and tries if the last try is right, else BLOCKED
