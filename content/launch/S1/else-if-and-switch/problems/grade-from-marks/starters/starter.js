const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const m = Number(data[0]);   // the marks are already read

// yahan likho: an else-if ladder from the top grade down (90 A, 75 B, 60 C, 33 D, else F); print the grade
