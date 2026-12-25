const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const cls = Number(data[0]);   // the class number is already read
const sec = data[1];   // the section letter is already read
const roll = Number(data[2]);   // the roll number is already read

// yahan likho: print the 2 lines of the tag
