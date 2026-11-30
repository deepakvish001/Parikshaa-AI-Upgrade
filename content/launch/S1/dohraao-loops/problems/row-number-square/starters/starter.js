const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the size of the drill square is already read

// yahan likho: print chart 1 (n rows, each 1 2 ... n), then 1 empty line, then chart 2 (row i is i written n times); single spaces between numbers
