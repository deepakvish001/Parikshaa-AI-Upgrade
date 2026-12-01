const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const r = parseInt(data[0], 10);
console.log("Roll " + r + ":Present");   // the space after the colon is missing
