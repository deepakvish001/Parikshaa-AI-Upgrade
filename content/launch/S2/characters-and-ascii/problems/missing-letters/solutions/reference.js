const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

const A = "a".charCodeAt(0);

// seen[i] is true once the letter 'a' + i shows up in the word.
function missingLetters(s) {
  const seen = new Array(26).fill(false);
  for (let i = 0; i < s.length; i++) seen[s.charCodeAt(i) - A] = true;
  let res = "";
  for (let i = 0; i < 26; i++) {
    if (!seen[i]) res += String.fromCharCode(A + i);
  }
  if (res.length === 0) return "NONE";
  return res;
}

process.stdout.write(missingLetters(data[0]) + "\n");
