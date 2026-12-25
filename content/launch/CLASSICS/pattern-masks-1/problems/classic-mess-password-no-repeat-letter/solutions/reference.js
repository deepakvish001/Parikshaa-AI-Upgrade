const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the greatest length of a joined text with no repeated letter.
function longestPassword(words) {
  const masks = new Int32Array(1 << words.length);
  let size = 1;
  let best = 0;
  for (const word of words) {
    let bits = 0;
    let usable = true;
    for (let i = 0; i < word.length; i++) {
      const bit = 1 << (word.charCodeAt(i) - 97);
      if (bits & bit) usable = false;
      bits |= bit;
    }
    if (!usable) continue;
    const old = size;
    for (let i = 0; i < old; i++) {
      if (masks[i] & bits) continue;
      const joined = masks[i] | bits;
      masks[size++] = joined;
      let letters = 0;
      for (let v = joined; v; v &= v - 1) letters++;
      if (letters > best) best = letters;
    }
  }
  return best;
}

console.log(longestPassword(data.slice(1)));
