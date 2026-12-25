const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function lettersNeeded(names, tickets) {
  const order = names.map((_, i) => i);
  order.sort((a, b) => tickets[b] - tickets[a] || (names[a] < names[b] ? -1 : 1));
  const nxt = [new Map()];
  const owner = [order[0]];
  for (const i of order) {
    let node = 0;
    for (const ch of names[i]) {
      if (!nxt[node].has(ch)) {
        nxt[node].set(ch, nxt.length);
        nxt.push(new Map());
        owner.push(i);
      }
      node = nxt[node].get(ch);
    }
  }
  return names.map((name, i) => {
    let node = 0;
    let typed = 0;
    while (owner[node] !== i && typed < name.length) {
      node = nxt[node].get(name[typed]);
      typed++;
    }
    return owner[node] === i ? typed : -1;
  });
}

const names = [];
const tickets = [];
for (let i = 1; i + 1 < data.length; i += 2) {
  names.push(data[i]);
  tickets.push(Number(data[i + 1]));
}
console.log(lettersNeeded(names, tickets).join(" "));
