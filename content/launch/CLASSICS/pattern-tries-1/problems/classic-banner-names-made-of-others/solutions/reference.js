const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the words that are made of two or more other words of the list.
function joinedNames(words) {
  let total = 1;
  for (const w of words) total += w.length;
  const child = new Int32Array(total * 26);
  const ends = new Uint8Array(total);
  let used = 1;
  for (const word of words) {
    let node = 0;
    for (let i = 0; i < word.length; i++) {
      const key = node * 26 + word.charCodeAt(i) - 97;
      if (!child[key]) child[key] = used++;
      node = child[key];
    }
    ends[node] = 1;
  }
  const answer = [];
  for (const word of words) {
    const len = word.length;
    const good = new Uint8Array(len + 1);
    good[len] = 1;
    for (let start = len - 1; start >= 0; start--) {
      let node = 0;
      for (let end = start + 1; end <= len; end++) {
        node = child[node * 26 + word.charCodeAt(end - 1) - 97];
        if (!node) break;
        if (ends[node] && good[end] && end - start < len) {
          good[start] = 1;
          break;
        }
      }
    }
    if (good[0]) answer.push(word);
  }
  return answer;
}

const words = data.slice(1);
const found = joinedNames(words);
console.log([found.length, ...found].join("\n"));
