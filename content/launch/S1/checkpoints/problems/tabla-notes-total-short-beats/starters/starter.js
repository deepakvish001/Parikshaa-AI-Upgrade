const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
// yahan likho: the notes are data[1] to data[n]; print the total short beats
