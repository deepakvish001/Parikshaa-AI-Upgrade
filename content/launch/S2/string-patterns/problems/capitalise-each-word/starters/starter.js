const line = require("fs").readFileSync(0, "utf8").split("\n")[0].replace(/\r$/, "");

// Return line with the first letter of every word made a capital. Words are separated
// by exactly one space; everything else stays as it is.
function capitaliseWords(line) {
  // TODO: your code here
  return line;
}

process.stdout.write(capitaliseWords(line) + "\n");
