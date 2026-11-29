const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const m = Number(data[0]);
const name = data[1];
console.log("Call " + m + " at " + name);   // number and name are in the wrong places
