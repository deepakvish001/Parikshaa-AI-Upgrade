class SlipIds {
  constructor(shards, shardBits, seqBits) {
    // TODO: the settings, and what you must count
  }

  make(time, farmer) {
    return 0n;
  }

  read(id) {
    return [0n, 0n, 0n];
  }

  page(store, shard, start, end, count, after) {
    return [];
  }
}

// ---- The program around your class. ----
class Store {
  constructor(shards) {
    this.ids = Array.from({ length: Number(shards) }, () => []);
    this.rows = 0;
  }

  put(shard, id) {
    const ids = this.ids[shard];
    const at = ids.findIndex((x) => x > id);
    ids.splice(at < 0 ? ids.length : at, 0, id);
  }

  /** The shard's ids from low to high, both included, smallest first, at most count. */
  scan(shard, low, high, count) {
    const found = this.ids[shard].filter((id) => low <= id && id <= high).slice(0, Number(count));
    this.rows += found.length;
    return found;
  }
}

function main() {
  const [, settings, ...lines] = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const [shards, shardBits, seqBits] = settings.split(" ").map(BigInt);
  const maker = new SlipIds(shards, shardBits, seqBits);
  const store = new Store(shards);
  const out = [];
  for (const line of lines) {
    const [kind, ...rest] = line.split(" ");
    const w = rest.map((x) => (x === "-" ? null : BigInt(x)));
    if (kind === "slip") {
      const [time, farmer] = w;
      const id = maker.make(time, farmer);
      if (id !== null) store.put(farmer % shards, id);
      out.push(id === null ? "full" : `${id}`);
    } else if (kind === "read") {
      out.push(maker.read(w[0]).join(" "));
    } else {
      const [shard, start, end, count, after] = w;
      store.rows = 0;
      const found = maker.page(store, shard, start, end, count, after);
      out.push(`${found.length > 0 ? found.join(" ") : "none"} rows ${store.rows}`);
    }
  }

  console.log(out.join("\n"));
}

main();
