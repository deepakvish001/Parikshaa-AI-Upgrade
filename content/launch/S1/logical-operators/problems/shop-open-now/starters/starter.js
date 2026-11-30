const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const o = Number(data[0]), c = Number(data[1]), t = Number(data[2]);   // opening hour, closing hour and the hour now are already read

// yahan likho: decide if the shop is open at hour t (remember shops that close after midnight); print OPEN or CLOSED
