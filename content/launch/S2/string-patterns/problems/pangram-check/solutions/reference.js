const line = require("fs").readFileSync(0, "utf8").split("\n")[0].replace(/\r$/, "");

// seen[c] says "letter c is already in the line". A capital is first turned into its small
// letter, so A and a fill the same box. Anything that is not a letter is skipped.
// found grows only the first time a box is filled, so a repeated letter is counted once.
function countMissing(line) {
  const seen = new Array(26).fill(false);
  let found = 0;
  for (let i = 0; i < line.length; i++) {
    let code = line.charCodeAt(i);
    if (code >= 65 && code <= 90) code += 32;
    if (code >= 97 && code <= 122) {
      const c = code - 97;
      if (!seen[c]) {
        seen[c] = true;
        found++;
      }
    }
  }
  return 26 - found;
}

const missing = countMissing(line);
process.stdout.write((missing === 0 ? "YES" : String(missing)) + "\n");
