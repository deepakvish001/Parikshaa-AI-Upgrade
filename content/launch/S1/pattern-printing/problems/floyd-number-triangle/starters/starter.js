const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the number of steps is already read

// yahan likho: keep one counter k that starts at 1; row i prints the next i numbers with 1 space between them
