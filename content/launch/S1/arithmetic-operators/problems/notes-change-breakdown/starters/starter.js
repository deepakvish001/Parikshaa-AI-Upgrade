const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]);   // the amount to pay is already read

// yahan likho: count the 500, 200 and 100 notes one after another, then print the 3 counts and what is left
