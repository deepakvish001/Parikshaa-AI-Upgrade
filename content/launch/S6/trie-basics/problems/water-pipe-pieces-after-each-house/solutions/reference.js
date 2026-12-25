const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function pipePieces(kinds, ways) {
  const nxt = [new Map()];
  const used = [0];
  const totals = [];
  let pieces = 0;
  for (let i = 0; i < ways.length; i++) {
    let node = 0;
    for (const ch of ways[i]) {
      if (!nxt[node].has(ch)) {
        nxt[node].set(ch, nxt.length);
        nxt.push(new Map());
        used.push(0);
      }
      node = nxt[node].get(ch);
      if (kinds[i] === "+") {
        if (++used[node] === 1) pieces++;
      } else {
        if (--used[node] === 0) pieces--;
      }
    }
    totals.push(pieces);
  }
  return totals;
}

const kinds = [];
const ways = [];
for (let i = 1; i + 1 < data.length; i += 2) {
  kinds.push(data[i]);
  ways.push(data[i + 1]);
}
console.log(pipePieces(kinds, ways).join("\n"));
