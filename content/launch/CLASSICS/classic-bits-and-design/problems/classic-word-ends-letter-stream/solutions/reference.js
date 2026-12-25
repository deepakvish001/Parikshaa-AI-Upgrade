const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// words are the codes; return a string of 0 and 1, one for each letter of stream.
function streamHits(words, stream) {
  const root = new Map();
  for (const word of words) {
    let node = root;
    for (let i = word.length - 1; i >= 0; i--) {
      if (!node.has(word[i])) node.set(word[i], new Map());
      node = node.get(word[i]);
    }
    node.set("$", true);
  }
  const marks = [];
  for (let i = 0; i < stream.length; i++) {
    let node = root;
    let hit = "0";
    for (let j = i; j >= 0; j--) {
      node = node.get(stream[j]);
      if (!node) break;
      if (node.has("$")) {
        hit = "1";
        break;
      }
    }
    marks.push(hit);
  }
  return marks.join("");
}

const w = Number(data[0]);
console.log(streamHits(data.slice(1, 1 + w), data[1 + w]));
