const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return all sentences that s can be cut into, in dictionary order.
function allSentences(s, words) {
  const known = new Set(words);
  const n = s.length;
  const ends = new Array(n + 1).fill(false);
  ends[n] = true;
  for (let i = n - 1; i >= 0; i--)
    for (let j = i + 1; j <= Math.min(n, i + 10); j++)
      if (ends[j] && known.has(s.slice(i, j))) ends[i] = true;
  const out = [];
  const parts = [];
  const cut = (i) => {
    if (i === n) {
      out.push(parts.join(" "));
      return;
    }
    for (let j = i + 1; j <= Math.min(n, i + 10); j++) {
      const word = s.slice(i, j);
      if (ends[j] && known.has(word)) {
        parts.push(word);
        cut(j);
        parts.pop();
      }
    }
  };
  if (ends[0]) cut(0);
  return out;
}

const answer = allSentences(data[0], data.slice(2));
console.log([answer.length, ...answer].join("\n"));
