const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the number of pairs i < j of matching cards.
function matchingPairs(words) {
  const seen = new Map();
  let pairs = 0;
  const counts = new Int32Array(26);
  for (const word of words) {
    counts.fill(0);
    for (let i = 0; i < word.length; i++) counts[word.charCodeAt(i) - 97]++;
    let best = 0;
    for (let s = 1; s < 26; s++) {
      for (let t = 0; t < 26; t++) {
        const a = counts[(s + t) % 26], b = counts[(best + t) % 26];
        if (a !== b) {
          if (a > b) best = s;
          break;
        }
      }
    }
    let key = "";
    for (let t = 0; t < 26; t++) key += counts[(best + t) % 26] + ",";
    const before = seen.get(key) || 0;
    pairs += before;
    seen.set(key, before + 1);
  }
  return pairs;
}

console.log(String(matchingPairs(data.slice(1))));
