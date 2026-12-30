class RateStore {
  constructor(limit, disk) {
    Object.assign(this, { limit, disk, table: new Map(), ends: [] });
  }

  put(crop, rate) {
    this.table.set(crop, rate);
    if (this.table.size < this.limit) return;
    const crops = [...this.table.keys()].sort();
    this.disk.write(crops.map((name) => ({ crop: name, rate: this.table.get(name) })));
    this.ends.push({ first: crops[0], last: crops.at(-1) });
    this.table.clear();
  }

  get(crop) {
    if (this.table.has(crop)) return this.table.get(crop);
    for (let run = this.ends.length - 1; run >= 0; run--) {
      const { first, last } = this.ends[run];
      if (crop < first || crop > last) continue;
      const rate = this.disk.look(run, crop);
      if (rate !== null) return rate;
    }
    return null;
  }
}

// ---- The disk and the program around your class. ----
class Disk {
  constructor(out) {
    Object.assign(this, { out, runs: [], looks: 0 });
  }

  write(pairs) {
    if (pairs.some(({ crop }, i) => i > 0 && pairs[i - 1].crop >= crop)) this.out.push("run not sorted");
    this.runs.push(new Map(pairs.map(({ crop, rate }) => [crop, rate])));
  }

  /** The crop's rate in this run, or null. */
  look(run, crop) {
    this.looks += 1;
    return this.runs[run].get(crop) ?? null;
  }
}

function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const out = [];
  const disk = new Disk(out);
  const store = new RateStore(Number(lines[1]), disk);
  for (const line of lines.slice(2)) {
    const [kind, crop, rate] = line.split(" ");
    if (kind === "put") {
      store.put(crop, Number(rate));
      continue;
    }
    disk.looks = 0;
    const found = store.get(crop);
    out.push(`${found ?? "none"} ${disk.looks}`);
  }
  console.log(out.join("\n"));
}

main();
