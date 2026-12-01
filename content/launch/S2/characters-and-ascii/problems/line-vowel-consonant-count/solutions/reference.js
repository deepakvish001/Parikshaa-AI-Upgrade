let s = require("fs").readFileSync(0, "utf8").split("\n")[0];
if (s.endsWith("\r")) s = s.slice(0, -1);

// Turn a capital letter into its small letter first, then compare with the five vowels.
function isVowel(c) {
  if (c >= "A" && c <= "Z") c = String.fromCharCode(c.charCodeAt(0) - 65 + 97);
  return c === "a" || c === "e" || c === "i" || c === "o" || c === "u";
}

function isLetter(c) {
  return (c >= "a" && c <= "z") || (c >= "A" && c <= "Z");
}

function countVowels(s) {
  let vowels = 0;
  for (const c of s) {
    if (isVowel(c)) vowels++;
  }
  return vowels;
}

function countConsonants(s) {
  let consonants = 0;
  for (const c of s) {
    if (isLetter(c) && !isVowel(c)) consonants++;
  }
  return consonants;
}

process.stdout.write(countVowels(s) + " " + countConsonants(s) + "\n");
