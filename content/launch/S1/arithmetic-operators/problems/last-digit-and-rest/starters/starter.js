const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the book code is already read

// yahan likho: find the last digit and the number without it, then print them with a space between
