const line = require("fs").readFileSync(0, "utf8").split("\n")[0].replace(/\r$/, "");

// Split at single spaces, then throw away the empty pieces that extra spaces make.
function countWords(line) {
  let count = 0;
  for (const w of line.split(" ")) {
    if (w.length > 0) count++;
  }
  return count;
}

process.stdout.write(countWords(line) + "\n");
