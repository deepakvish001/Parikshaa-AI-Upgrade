const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const morning = Number(data[0]);   // the morning reading is already read
const noon = Number(data[1]);   // the noon reading is already read

const rise = noon - morning;
console.log("Rise: " + rise + " degrees");
