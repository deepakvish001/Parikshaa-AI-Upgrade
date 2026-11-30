const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const name = data[0];   // the student's name is already read

// yahan likho: print the 5 lines of the letter, with the 2 blank lines
