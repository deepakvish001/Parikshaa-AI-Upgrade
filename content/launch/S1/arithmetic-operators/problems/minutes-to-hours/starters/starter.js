const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);   // the study minutes are already read

// yahan likho: find the full hours and the minutes left, then print them with a space between
