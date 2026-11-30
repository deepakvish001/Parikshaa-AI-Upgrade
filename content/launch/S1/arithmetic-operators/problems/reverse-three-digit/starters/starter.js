const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the room number is already read

// yahan likho: take out the 3 digits, build the reversed number from them, then print it
