const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const c = data[0];   // the character is already read

// yahan likho: use switch on c to print the value of the capital Roman letter (I V X L C D M); for any other character print INVALID
