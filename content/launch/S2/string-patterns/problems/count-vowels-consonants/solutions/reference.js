const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// a, e, i, o, u, small or capital. 'y' is a consonant in this problem.
function isVowel(c) {
  return "aeiou".includes(c.toLowerCase());
}

function countVowels(w) {
  let v = 0;
  for (const c of w) {
    if (isVowel(c)) v++;
  }
  return v;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const w = data[1 + k];
  const v = countVowels(w);
  out.push(v + " " + (w.length - v));
}
process.stdout.write(out.join("\n") + "\n");
