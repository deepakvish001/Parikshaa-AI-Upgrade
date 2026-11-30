const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const first = data[0];     // first name is already read
const surname = data[1];   // surname is already read

// yahan likho: print the register line, then the full name
