/** The hash of the statement: a position from 0 to size - 1. */
function spot(text, size) {
  let h = 0;
  for (const c of text) h = (h + c.charCodeAt(0)) ** 3 % size;
  return h;
}

class Ring {
  constructor(size, servers) {
    this.size = size;
    this.at = new Map(); // position of a point -> its server
    for (const [name, points] of servers) {
      for (let i = 1; i <= points; i++) {
        const place = spot(`${i}#${name}`, size);
        if (!this.at.has(place) || name < this.at.get(place)) this.at.set(place, name);
      }
    }
    this.places = [...this.at.keys()].sort((a, b) => a - b);
    this.held = new Map();
    let before = this.places.at(-1) - size;
    for (const place of this.places) {
      const name = this.at.get(place);
      this.held.set(name, (this.held.get(name) ?? 0) + place - before);
      before = place;
    }
  }

  owner(key) {
    const from = spot(key, this.size);
    return this.at.get(this.places.find((place) => place >= from) ?? this.places[0]);
  }

  share(name) {
    return this.held.get(name) ?? 0;
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const [size, n] = lines[1].split(" ").map(Number);
  const servers = lines.slice(2, 2 + n).map((line) => {
    const [name, points] = line.split(" ");
    return [name, Number(points)];
  });
  const ring = new Ring(size, servers);
  const out = [];
  for (const line of lines.slice(2 + n)) {
    const [kind, word] = line.split(" ");
    out.push(kind === "find" ? `${word} ${ring.owner(word)}` : `${word} holds ${ring.share(word)}`);
  }
  console.log(out.join("\n"));
}

main();
