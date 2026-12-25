const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return an array: for each puzzle, the number of words that fit it.
function countWords(words, puzzles) {
  const bit = (c) => 1 << (c.charCodeAt(0) - 97);
  const seen = new Map();
  for (const word of words) {
    let mask = 0;
    for (const c of word) mask |= bit(c);
    seen.set(mask, (seen.get(mask) || 0) + 1);
  }
  return puzzles.map((puzzle) => {
    const first = bit(puzzle[0]);
    let others = 0;
    for (let i = 1; i < 7; i++) others |= bit(puzzle[i]);
    let fit = 0;
    for (let sub = others; ; sub = (sub - 1) & others) {
      fit += seen.get(sub | first) || 0;
      if (sub === 0) break;
    }
    return fit;
  });
}

const w = Number(data[0]);
console.log(countWords(data.slice(2, 2 + w), data.slice(2 + w)).join(" "));
