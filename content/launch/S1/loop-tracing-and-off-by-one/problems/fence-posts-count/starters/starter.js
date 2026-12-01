const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const L = Number(data[0]);   // the length of the fence in metres is already read
const g = Number(data[1]);   // the gap between two posts is already read

// yahan likho: a loop over the positions 0, g, 2g, ..., L that counts the posts; print the count
