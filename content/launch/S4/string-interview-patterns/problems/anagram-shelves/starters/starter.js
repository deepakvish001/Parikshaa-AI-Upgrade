const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = parseInt(data[0], 10);
const words = data.slice(1, 1 + n);
// TODO: put the anagrams together, sort each shelf, sort the shelves by their first word,
// then print the number of shelves and 1 line per shelf.
const out = [];
process.stdout.write(out.join("\n") + "\n");
