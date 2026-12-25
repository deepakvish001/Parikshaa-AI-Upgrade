const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the largest product of lengths of two words with no common letter.
function bestPair(words) {
  const masks = words.map((w) => {
    let mask = 0;
    for (const ch of w) mask |= 1 << (ch.charCodeAt(0) - 97);
    return mask;
  });
  let best = 0;
  for (let i = 0; i < words.length; i++)
    for (let j = 0; j < i; j++)
      if ((masks[i] & masks[j]) === 0) best = Math.max(best, words[i].length * words[j].length);
  return best;
}

console.log(bestPair(data.slice(1)));
