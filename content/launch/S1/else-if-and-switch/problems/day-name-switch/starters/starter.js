const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const d = Number(data[0]);   // the day number is already read

// yahan likho: a switch on d with case 1 (Monday) to case 7 (Sunday), a break after each case, and default for INVALID
