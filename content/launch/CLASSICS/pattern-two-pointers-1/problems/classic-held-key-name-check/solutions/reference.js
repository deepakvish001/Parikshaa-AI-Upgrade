const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function couldBeTyped(word, typed) {
  let i = 0;
  for (let j = 0; j < typed.length; j++) {
    if (i < word.length && typed[j] === word[i]) {
      i++;
    } else if (j === 0 || typed[j] !== typed[j - 1]) {
      return false;
    }
  }
  return i === word.length;
}

console.log(couldBeTyped(data[0], data[1]) ? "YES" : "NO");
