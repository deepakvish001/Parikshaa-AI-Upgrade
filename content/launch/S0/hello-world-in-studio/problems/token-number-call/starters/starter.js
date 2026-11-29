const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = parseInt(data[0], 10);   // the token number is already read

// yahan likho: print the call for token t
