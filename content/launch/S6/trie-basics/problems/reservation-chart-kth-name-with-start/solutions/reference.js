const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function chartNames(kinds, words, ks) {
  const nxt = [new Map()];
  const below = [0];
  const here = [0];
  const found = [];
  for (let i = 0; i < words.length; i++) {
    let node = 0;
    if (kinds[i] === "add") {
      for (const ch of words[i]) {
        if (!nxt[node].has(ch)) {
          nxt[node].set(ch, nxt.length);
          nxt.push(new Map());
          below.push(0);
          here.push(0);
        }
        node = nxt[node].get(ch);
        below[node]++;
      }
      here[node]++;
      continue;
    }
    for (const ch of words[i]) {
      node = nxt[node].get(ch);
      if (node === undefined) break;
    }
    let k = ks[i];
    let name = "-";
    if (node !== undefined && k <= below[node]) {
      name = words[i];
      while (k > here[node]) {
        k -= here[node];
        for (const ch of [...nxt[node].keys()].sort()) {
          const child = nxt[node].get(ch);
          if (k <= below[child]) {
            name += ch;
            node = child;
            break;
          }
          k -= below[child];
        }
      }
    }
    found.push(name);
  }
  return found;
}

const kinds = [];
const words = [];
const ks = [];
let at = 1;
for (let i = 0; i < Number(data[0]); i++) {
  const ask = data[at] === "ask";
  kinds.push(data[at]);
  words.push(data[at + 1]);
  ks.push(ask ? Number(data[at + 2]) : 0);
  at += ask ? 3 : 2;
}
console.log(chartNames(kinds, words, ks).join("\n"));
