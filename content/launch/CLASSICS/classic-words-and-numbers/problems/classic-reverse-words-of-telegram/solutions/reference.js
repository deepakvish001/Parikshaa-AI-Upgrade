const data = require("fs").readFileSync(0, "utf8");

// Return the words of line in reverse order, one space between them.
function reverseWords(line) {
  const words = line.split(" ").filter((w) => w !== "");
  return words.reverse().join(" ");
}

const line = data.split("\n")[0].replace(/\r$/, "");
console.log(reverseWords(line));
