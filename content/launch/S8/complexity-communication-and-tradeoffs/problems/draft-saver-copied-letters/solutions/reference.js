const keys = require("fs").readFileSync(0, "utf8").trim();

function copiedLetters(keys) {
  let length = 0;
  let total = 0;
  for (const key of keys) {
    if (key === "!") length = 0;
    else if (key !== "<") length++;
    else if (length > 0) length--;
    total += length;
  }
  return total;
}

console.log(copiedLetters(keys));
