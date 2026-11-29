let s = require("fs").readFileSync(0, "utf8").split("\n")[0];
if (s.endsWith("\r")) s = s.slice(0, -1);

// Return true if c is a, e, i, o or u, small or capital.
function isVowel(c) {
  // TODO: your code here
  return false;
}

// Return how many characters of s are vowels.
function countVowels(s) {
  // TODO: your code here
  return 0;
}

// Return how many characters of s are letters but not vowels.
function countConsonants(s) {
  // TODO: your code here
  return 0;
}

process.stdout.write(countVowels(s) + " " + countConsonants(s) + "\n");
