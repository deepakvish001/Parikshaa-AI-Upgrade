class SlipIds {
  constructor(shards, shardBits, seqBits) {
    Object.assign(this, { shards, shardBits, seqBits, topSeq: (1n << seqBits) - 1n });
    this.used = new Map(); // the smallest id of a time and shard -> ids made there
  }

  pack(time, shard, seq) {
    return (((time << this.shardBits) | shard) << this.seqBits) | seq;
  }

  make(time, farmer) {
    const first = this.pack(time, farmer % this.shards, 0n);
    const seq = this.used.get(first) ?? 0n;
    if (seq > this.topSeq) return null;
    this.used.set(first, seq + 1n);
    return first + seq;
  }

  read(id) {
    const high = id >> this.seqBits;
    return [high >> this.shardBits, high & ((1n << this.shardBits) - 1n), id & this.topSeq];
  }

  page(store, shard, start, end, count, after) {
    let low = this.pack(start, shard, 0n);
    const high = this.pack(end, shard, this.topSeq);
    if (after !== null && after >= low) low = after + 1n;
    return store.scan(shard, low, high, count);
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
