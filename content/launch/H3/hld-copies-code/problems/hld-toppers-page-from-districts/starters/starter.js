/** A district server. All you can do with it is next(). */
class Shard {
  static moved = 0; // rows moved by all shards together
  #rows;
  #at = 0;

  constructor(rows) {
    this.#rows = rows;
  }

  /** The next row as [name, marks], or null when no row is left. */
  next() {
    if (this.#at === this.#rows.length) return null;
    Shard.moved += 1;
    return this.#rows[this.#at++];
  }
}

class Toppers {
  constructor(shards) {
    // TODO: what do you keep between two pages?
    this.shards = shards;
  }

  more(k) {
    return [];
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const s = Number(lines[1]);
  const shards = lines.slice(2, 2 + s).map((line) => {
    const rows = line.split(" ").filter((one) => one !== "-").map((one) => one.split(":"));
    return new Shard(rows.map(([name, marks]) => [name, Number(marks)]));
  });

  const toppers = new Toppers(shards);
  const out = [];
  for (const line of lines.slice(2 + s)) {
    const page = toppers.more(Number(line.split(" ")[1]));
    out.push(page.map(([name, marks]) => `${name}:${marks}`).join(" ") || "-", `moved ${Shard.moved}`);
  }

  console.log(out.join("\n"));
}

main();
