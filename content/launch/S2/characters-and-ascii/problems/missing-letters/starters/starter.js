const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

const A = "a".charCodeAt(0);

// Return the letters a to z that never show up in s, in alphabet order, or "NONE".
function missingLetters(s) {
  // TODO: your code here
  return "NONE";
}

process.stdout.write(missingLetters(data[0]) + "\n");
