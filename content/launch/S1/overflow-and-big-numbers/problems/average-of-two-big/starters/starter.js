const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]);   // the 2 farm readings are already read
const b = Number(data[1]);

// yahan likho: find (a + b) / 2 rounded down and print it
