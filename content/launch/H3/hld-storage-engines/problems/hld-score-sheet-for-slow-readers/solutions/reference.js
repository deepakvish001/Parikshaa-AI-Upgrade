class ScoreSheet {
  constructor() {
    this.number = 0;
    this.versions = new Map();
    this.opened = []; // for each open reader, the last save before he came: never falling
  }

  save(changes) {
    this.number += 1;
    for (const { player, score } of changes) {
      this.versions.set(player, [...this.kept(player), { number: this.number, score }]);
      this.clean(player);
    }
  }

  open() {
    this.opened.push(this.number);
    return this.number;
  }

  read(ticket, player) {
    const seen = this.kept(player).filter(({ number }) => number <= ticket);
    return seen.length > 0 ? seen.at(-1).score : null;
  }

  close(ticket) {
    this.opened.splice(this.opened.indexOf(ticket), 1);
    for (const player of this.versions.keys()) this.clean(player);
  }

  /** Keeps the newest version and those with an open reader before the next version. */
  clean(player) {
    const own = this.versions.get(player);
    let at = 0;
    const stay = own.filter(({ number }, i) => {
      if (i === own.length - 1) return true;
      while (at < this.opened.length && this.opened[at] < number) at++;
      return at < this.opened.length && this.opened[at] < own[i + 1].number;
    });
    this.versions.set(player, stay);
  }

  kept(player) {
    return [...(this.versions.get(player) ?? [])];
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const sheet = new ScoreSheet();
  const tickets = new Map();
  const out = [];
  for (const line of lines.slice(1)) {
    const [kind, ...words] = line.split(" ");
    const [name, player] = words;
    if (kind === "save") {
      const pairs = words.map((word) => word.split("="));
      sheet.save(pairs.map(([who, score]) => ({ player: who, score: Number(score) })));
    } else if (kind === "open") {
      tickets.set(name, sheet.open());
    } else if (kind === "read") {
      out.push(sheet.read(tickets.get(name), player) ?? "none");
    } else if (kind === "close") {
      sheet.close(tickets.get(name));
      tickets.delete(name);
    } else {
      out.push(`${name} ${sheet.kept(name).map(({ number, score }) => `${number}:${score}`).join(" ") || "-"}`);
    }
  }
  console.log(out.join("\n"));
}

main();
