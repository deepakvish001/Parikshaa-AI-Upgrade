const lines = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
const title = lines[0];          // line 1, spaces and all
const year = Number(lines[1]);   // line 2, turned from text into a number
console.log(title + " (" + year + ")");
