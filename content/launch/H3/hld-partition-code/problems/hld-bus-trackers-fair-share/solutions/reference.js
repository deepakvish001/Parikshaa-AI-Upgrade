/** The hash of the statement: a position from 0 to size - 1. */
function spot(text, size) {
  let h = 0;
  for (const c of text) h = (h + c.charCodeAt(0)) ** 3 % size;
  return h;
}

class Balancer {
  constructor(size, points, extra) {
    Object.assign(this, { size, points, extra });
    this.stands = []; // { place, name }, in order around the circle
    this.load = new Map();
    this.server = new Map(); // bus -> server, the earliest placed first
  }

  up(name) {
    this.load.set(name, 0);
    for (let i = 1; i <= this.points; i++) this.stands.push({ place: spot(`${i}#${name}`, this.size), name });
    this.stands.sort((a, b) => a.place - b.place || (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
  }

  connect(bus) {
    if (this.server.has(bus)) return this.server.get(bus);
    const cap = Math.ceil(((100 + this.extra) * (this.server.size + 1)) / (100 * this.load.size));
    const from = spot(bus, this.size);
    let i = this.stands.findIndex((stand) => stand.place >= from);
    if (i < 0) i = 0;
    while (this.load.get(this.stands[i].name) >= cap) i = (i + 1) % this.stands.length;
    const { name } = this.stands[i];
    this.server.set(bus, name);
    this.load.set(name, this.load.get(name) + 1);
    return name;
  }

  close(bus) {
    if (!this.server.has(bus)) return;
    const name = this.server.get(bus);
    this.load.set(name, this.load.get(name) - 1);
    this.server.delete(bus);
  }

  down(name) {
    this.stands = this.stands.filter((stand) => stand.name !== name);
    this.load.delete(name);
    const lost = [...this.server.keys()].filter((bus) => this.server.get(bus) === name);
    for (const bus of lost) this.server.delete(bus);
    return lost.map((bus) => [bus, this.connect(bus)]);
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const balancer = new Balancer(...lines[1].split(" ").map(Number));
  const out = [];
  for (const line of lines.slice(2)) {
    const [kind, word] = line.split(" ");
    if (kind === "up") {
      balancer.up(word);
    } else if (kind === "connect") {
      out.push(`${word} ${balancer.connect(word)}`);
    } else if (kind === "close") {
      balancer.close(word);
    } else {
      const moves = balancer.down(word);
      for (const [bus, server] of moves) out.push(`${bus} -> ${server}`);
      out.push(`moved ${moves.length}`);
    }
  }
  console.log(out.join("\n"));
}

main();
