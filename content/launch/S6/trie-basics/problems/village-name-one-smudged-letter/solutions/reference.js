const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function countSmudged(names, texts) {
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
  return texts.map((text) => {
    let total = 0;
    let node = 0;
    for (let i = 0; i < text.length && node !== undefined; i++) {
      for (const [other, start] of nxt[node]) {
        if (other === text[i]) continue;
        let child = start;
        for (let j = i + 1; j < text.length && child !== undefined; j++) child = nxt[child].get(text[j]);
        if (child !== undefined) total += through[child];
      }
      node = nxt[node].get(text[i]);
    }
    if (node !== undefined) total += through[node];
    return total;
  });
}

const n = Number(data[0]);
console.log(countSmudged(data.slice(2, 2 + n), data.slice(2 + n)).join("\n"));
