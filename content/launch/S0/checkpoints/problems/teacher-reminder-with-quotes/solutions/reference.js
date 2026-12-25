const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const name = data[0];   // the student's name is already read
const k = Number(data[1]);   // the number of charts is already read

console.log("Ma'am said: \"" + name + ", bring " + k + " charts.\"");
