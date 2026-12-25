const [r, c, k] = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
// yahan likho: print r rows of c places, with a dot at place k
