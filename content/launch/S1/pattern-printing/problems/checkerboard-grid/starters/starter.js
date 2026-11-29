const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const r = Number(data[0]);
const c = Number(data[1]);   // the number of tile rows and the tiles in each row are already read

// yahan likho: for each row i (1 to r), print c characters with no spaces: '#' when (i + j) is even, '.' when it is odd
