const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function countStarts(names, typed) {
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
  return typed.map((word) => {
    let node = 0;
    for (const ch of word) {
      node = nxt[node].get(ch);
      if (node === undefined) return 0;
    }
    return through[node];
  });
}

const n = Number(data[0]);
console.log(countStarts(data.slice(2, 2 + n), data.slice(2 + n)).join("\n"));
