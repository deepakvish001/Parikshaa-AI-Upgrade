const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const hindi = Number(data[0]);     // the Hindi mark is already read
const science = Number(data[1]);   // the Science mark is already read
const maths = Number(data[2]);     // the Maths mark is already read

// yahan likho: print the 3 marks on one line, one space between them
