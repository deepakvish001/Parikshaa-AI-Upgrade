const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const m = Number(data[0]);    // the minutes are already read
const s = Number(data[1]);    // the seconds are already read

// your code here: find the seconds and print the line
