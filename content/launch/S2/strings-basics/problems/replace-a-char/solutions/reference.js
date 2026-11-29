const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0);

// A JavaScript string cannot change, so build an array of characters and join it.
function replaceChar(s, x, y) {
  const chars = s.split("");
  for (let i = 0; i < chars.length; i++) {
    if (chars[i] === x) chars[i] = y;
  }
  return chars.join("");
}

process.stdout.write(replaceChar(data[0], data[1], data[2]) + "\n");
