const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the starting number is already read

// yahan likho: a while loop from n down to 1, one number per line; then print LIFTOFF
