const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x !== "");

// Two boxes of 26: inA[c] says "letter c is somewhere in a", inB[c] the same for b.
// Repeats only set a box to true again. Then walk c from 0 to 25, so the answer comes out
// in a-z order with every letter once.
function commonLetters(a, b) {
  const inA = new Array(26).fill(false);
  const inB = new Array(26).fill(false);
  for (const ch of a) inA[ch.charCodeAt(0) - 97] = true;
  for (const ch of b) inB[ch.charCodeAt(0) - 97] = true;
  let r = "";
  for (let c = 0; c < 26; c++) {
    if (inA[c] && inB[c]) r += String.fromCharCode(97 + c);
  }
  if (r === "") return "NONE";
  return r;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) out.push(commonLetters(data[1 + 2 * k], data[2 + 2 * k]));
process.stdout.write(out.join("\n") + "\n");
