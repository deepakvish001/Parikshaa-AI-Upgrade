const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return every word replaced by the shortest code it begins with.
function shortenWords(codes, words) {
  const root = new Map();
  for (const code of codes) {
    let node = root;
    for (const ch of code) {
      if (!node.has(ch)) node.set(ch, new Map());
      node = node.get(ch);
    }
    node.set("end", true);
  }
  return words.map((word) => {
    let node = root;
    for (let i = 0; i < word.length; i++) {
      node = node.get(word[i]);
      if (node === undefined) break;
      if (node.has("end")) return word.slice(0, i + 1);
    }
    return word;
  });
}

const m = Number(data[0]);
console.log(shortenWords(data.slice(1, 1 + m), data.slice(2 + m)).join(" "));
