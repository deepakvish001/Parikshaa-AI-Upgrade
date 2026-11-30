const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);   // split on any space or newline
const morning = Number(data[0]);
const noon = Number(data[1]);
const evening = Number(data[2]);
console.log(morning + " " + noon + " " + evening);
