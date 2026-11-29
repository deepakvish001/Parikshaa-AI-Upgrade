const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const x = Number(data[0]);   // the number on the board is already read

// yahan likho: print x - 1 and x + 1 on one line, with one space between
