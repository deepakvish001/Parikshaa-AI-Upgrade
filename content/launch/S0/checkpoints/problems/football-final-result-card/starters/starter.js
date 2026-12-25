const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = data[0];    // the first team is already read
const b = data[1];    // the second team is already read
const x = Number(data[2]);    // the first team's goals are already read
const y = Number(data[3]);    // the second team's goals are already read

// your code here: print the 2 lines of the result card
