const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the number on the token is already read

// yahan likho: if n is even print EVEN, otherwise print ODD
