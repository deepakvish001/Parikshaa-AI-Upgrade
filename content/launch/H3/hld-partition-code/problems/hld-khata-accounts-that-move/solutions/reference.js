/** The hash of the statement: a position from 0 to size - 1. */
function spot(text, size) {
  let h = 0;
  for (const c of text) h = (h + c.charCodeAt(0)) ** 3 % size;
  return h;
}

class Ring {
  constructor(size, points) {
    Object.assign(this, { size, points });
    this.stands = []; // { place, name }, in order around the circle
    this.home = new Map(); // account -> owner
  }

  owner(key) {
    const from = spot(key, this.size);
    let low = 0;
    let high = this.stands.length;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (this.stands[mid].place < from) low = mid + 1;
      else high = mid;
    }
    return this.stands[low % this.stands.length].name;
  }

  /** Give each account to its owner of now, and say which ones changed hands. */
  settle() {
    const moves = [];
    for (const [key, from] of this.home) {
      const to = this.owner(key);
      if (to === from) continue;
      moves.push([key, from, to]);
      this.home.set(key, to);
    }
    return moves.sort(([a], [b]) => (a < b ? -1 : 1));
  }

  join(name) {
    for (let i = 1; i <= this.points; i++) this.stands.push({ place: spot(`${i}#${name}`, this.size), name });
    this.stands.sort((a, b) => a.place - b.place || (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
    return this.settle();
  }

  leave(name) {
    this.stands = this.stands.filter((stand) => stand.name !== name);
    return this.settle();
  }

  put(key) {
    if (!this.home.has(key)) this.home.set(key, this.owner(key));
    return this.home.get(key);
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const ring = new Ring(...lines[1].split(" ").map(Number));
  const out = [];
  for (const line of lines.slice(2)) {
    const [kind, word] = line.split(" ");
    if (kind === "put") {
      out.push(`${word} ${ring.put(word)}`);
      continue;
    }
    const moves = kind === "join" ? ring.join(word) : ring.leave(word);
    for (const [key, from, to] of moves) out.push(`${key} ${from} -> ${to}`);
    out.push(`moved ${moves.length}`);
  }
  console.log(out.join("\n"));
}

main();
