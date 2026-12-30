class StockServer {
  constructor(shared, life) {
    // TODO: the shared cache, your local cache, and what the server has seen
  }

  read(now, seed) {
    return null;
  }

  answer(now, seed, packets, version) {
  }

  message(now, seed, version) {
  }
}

// ---- The program around your class. ----
/** The cache that all servers use. */
class Shared {
  constructor() {
    this.copies = new Map();
  }

  get(seed) {
    return this.copies.get(seed) ?? null;
  }

  put(seed, packets, version) {
    this.copies.set(seed, { packets, version });
  }

  delete(seed) {
    this.copies.delete(seed);
  }
}

function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const [count, life] = lines[1].split(" ").map(Number);
  const shared = new Shared();
  const servers = Array.from({ length: count }, () => new StockServer(shared, life));
  const database = new Map();
  const asking = new Map();
  const out = [];
  for (const line of lines.slice(2)) {
    const [kind, time, ...rest] = line.split(" ");
    const now = Number(time);
    if (kind === "stock") {
      const [seed, packets] = rest;
      database.set(seed, { packets: Number(packets), version: (database.get(seed)?.version ?? 0) + 1 });
    } else if (kind === "read") {
      const [name, number, seed] = rest;
      const server = servers[number - 1];
      const found = server.read(now, seed) ?? null;
      if (found === null) asking.set(name, { server, seed, ...database.get(seed) });
      out.push(found === null ? `${name} asks database` : `${name} ${found.packets} v${found.version}`);
    } else if (kind === "message") {
      const [number, seed, version] = rest;
      servers[number - 1].message(now, seed, Number(version));
    } else if (asking.has(rest[0])) {
      const { server, seed, packets, version } = asking.get(rest[0]);
      server.answer(now, seed, packets, version);
      out.push(`${rest[0]} ${packets} v${version}`);
    }
  }

  console.log(out.join("\n"));
}

main();
