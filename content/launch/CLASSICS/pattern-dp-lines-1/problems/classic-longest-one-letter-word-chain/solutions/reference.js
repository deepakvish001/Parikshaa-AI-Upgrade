const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// words are lowercase strings. Return the length of the longest chain.
function longestChain(words) {
  const order = words.slice().sort((a, b) => a.length - b.length);
  const best = new Map();
  let answer = 0;
  for (const word of order) {
    let length = 1;
    for (let cut = 0; cut < word.length; cut++) {
      const shorter = word.slice(0, cut) + word.slice(cut + 1);
      length = Math.max(length, (best.get(shorter) || 0) + 1);
    }
    best.set(word, length);
    answer = Math.max(answer, length);
  }
  return answer;
}

console.log(String(longestChain(data.slice(1))));
