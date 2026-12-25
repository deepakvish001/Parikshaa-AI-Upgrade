const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function sharedLetters(bride, groom) {
  const nxt = [new Map()];
  const through = [0];
  for (const name of bride) {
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
  let total = 0;
  for (const name of groom) {
    let node = 0;
    for (const ch of name) {
      node = nxt[node].get(ch);
      if (node === undefined) break;
      total += through[node];
    }
  }
  return total;
}

const n = Number(data[0]);
console.log(sharedLetters(data.slice(2, 2 + n), data.slice(2 + n)));
