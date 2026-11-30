const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The fewest letters to delete from a and b together so that they become anagrams.
function lettersToDelete(a, b) {
  const cnt = new Array(26).fill(0);
  for (let i = 0; i < a.length; i++) cnt[a.charCodeAt(i) - 97]++;
  for (let i = 0; i < b.length; i++) cnt[b.charCodeAt(i) - 97]--;
  let total = 0;
  for (let k = 0; k < 26; k++) total += Math.abs(cnt[k]);
  return total;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) out.push(String(lettersToDelete(data[1 + 2 * k], data[2 + 2 * k])));
process.stdout.write(out.join("\n") + "\n");
