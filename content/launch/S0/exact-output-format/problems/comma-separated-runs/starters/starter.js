const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const r1 = Number(data[0]);   // the 4 scores are already read
const r2 = Number(data[1]);
const r3 = Number(data[2]);
const r4 = Number(data[3]);

// yahan likho: print the 4 scores with a comma and a space between them
