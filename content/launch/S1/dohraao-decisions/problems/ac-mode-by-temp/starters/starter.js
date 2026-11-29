const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);   // room temperature is already read

// yahan likho: print COLD below 18, PLEASANT from 18 to 26, HOT above 26
