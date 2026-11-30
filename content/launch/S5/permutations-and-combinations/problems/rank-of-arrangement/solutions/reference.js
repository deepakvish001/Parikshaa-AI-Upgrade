const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

// The rank can be up to 20! (about 2.4e18), more than 2^53, so it is a BigInt.
const fact = [1n];
for (let i = 1; i <= 20; i++) fact.push(fact[i - 1] * BigInt(i));

// word has different letters. Returns its position (counting from 1) in the
// dictionary-order list of all arrangements of its letters.
function rankOf(word, from) {
  const m = word.length - from;
  if (m === 0) return 1n;
  let smaller = 0;
  for (let j = from + 1; j < word.length; j++) if (word[j] < word[from]) smaller++;
  return BigInt(smaller) * fact[m - 1] + rankOf(word, from + 1);
}

const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) out.push(rankOf(data[1 + q], 0).toString());
process.stdout.write(out.join("\n") + "\n");
