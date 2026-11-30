const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const first = data[0];    // split on every space: these are words, not lines
const second = data[1];
console.log(second);
console.log(first);
