const lines = require("fs").readFileSync(0, "utf8").split("\n");   // line 1, line 2, ...
const shelf = Number(lines[0]);
const title = lines[1];
console.log("Shelf " + shelf + ": " + title);
