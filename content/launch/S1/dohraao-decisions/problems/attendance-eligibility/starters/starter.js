const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]), t = Number(data[1]), f = Number(data[2]);   // classes attended, total classes and the medical flag are already read

// yahan likho: check at least 75%, or at least 60% with f = 1, using whole numbers only; print ALLOWED or DETAINED
