const lines = require("fs").readFileSync(0, "utf8").split("\n");
const m = parseInt(lines[0], 10);
const speech = lines.slice(1, 1 + m);   // the m lines, spaces and punctuation included
// TODO: count every word (a run of letters, without case); print the most said word
// (the smallest on a tie) and its count, then the number of different words.
process.stdout.write("\n");
