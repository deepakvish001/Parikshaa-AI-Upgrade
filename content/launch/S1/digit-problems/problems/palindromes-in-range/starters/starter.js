const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]);
const b = Number(data[1]);   // the first token a and the last token b are already read

// yahan likho: for each i from a to b (both included), reverse a copy of i with a digit loop and count i when the reverse equals i; print the count
