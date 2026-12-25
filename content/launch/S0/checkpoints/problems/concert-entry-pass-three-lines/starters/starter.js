const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const name = data[0];    // the singer's name is already read
const seat = Number(data[1]);    // the seat number is already read

// your code here: print the 3 lines of the pass
