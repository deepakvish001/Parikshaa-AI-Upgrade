const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function tagLengths(names) {
  const nxt = [new Map()];
  const through = [0];
  for (const name of names) {
    let node = 0;
    for (const ch of name) {
      if (!nxt[node].has(ch)) {
        nxt[node].set(ch, nxt.length);
        nxt.push(new Map());
        through.push(0);
      }
      node = nxt[node].get(ch);
      through[node]++;
    }
  }
  return names.map((name) => {
    let node = 0;
    let depth = 0;
    for (const ch of name) {
      node = nxt[node].get(ch);
      depth++;
      if (through[node] === 1) break;
    }
    return depth;
  });
}

console.log(tagLengths(data.slice(1)).join(" "));
