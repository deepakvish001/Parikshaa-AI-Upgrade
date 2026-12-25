const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const T = data[1];
// yahan likho: the act times are data[2] onwards; print how many acts are completed
