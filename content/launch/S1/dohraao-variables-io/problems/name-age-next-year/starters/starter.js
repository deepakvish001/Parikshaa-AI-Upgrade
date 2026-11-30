const lines = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
const name = lines[0];          // line 1: the full name, spaces and all, is already read
const age = Number(lines[1]);   // line 2: the age now is already read

// yahan likho: print the line <name> will be <age + 1> next year.
