const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const name = data[0];
const grade = data[1];   // the name and the grade letter are already read

// yahan likho: print "<name> got grade <grade>"
