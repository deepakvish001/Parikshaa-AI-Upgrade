const lines = require("fs").readFileSync(0, "utf8").split("\n");

// Walk every index of the text. Capital and small letters are different characters.
function countChar(text, c) {
  let count = 0;
  for (let i = 0; i < text.length; i++) {
    if (text[i] === c) count++;
  }
  return count;
}

const text = lines[0].replace(/\r$/, "");
const c = lines[1].trim();
process.stdout.write(countChar(text, c) + "\n");
