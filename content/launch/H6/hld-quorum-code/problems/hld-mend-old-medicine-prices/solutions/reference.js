class Reader {
  constructor(r, answer, mend) {
    Object.assign(this, { r, answer, mend });
    this.reads = new Map(); // rid -> the version each node holds, and the newest copy seen
  }

  start(rid) {
    this.reads.set(rid, { held: new Map(), version: 0, price: 0 });
  }

  reply(rid, node, version, price) {
    const read = this.reads.get(rid);
    const { held } = read;
    held.set(node, version);
    if (version > read.version) Object.assign(read, { version, price });
    if (held.size < this.r) return;
    if (held.size === this.r) this.answer(rid, read.version, read.price);
    for (const other of [...held.keys()].sort((a, b) => a - b)) {
      if (held.get(other) < read.version) {
        this.mend(rid, other, read.version, read.price);
        held.set(other, read.version);
      }
    }
  }

  close(rid) {
    if (this.reads.get(rid).held.size < this.r) this.answer(rid, null, null);
    this.reads.delete(rid);
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const out = [];
  const answer = (rid, version, price) => out.push(`${rid} ${version === null ? "failed" : `answer ${price} v${version}`}`);
  const mend = (rid, node, version, price) => out.push(`${rid} mend ${node} to ${price} v${version}`);
  const reader = new Reader(Number(lines[1]), answer, mend);
  for (const line of lines.slice(2)) {
    const [kind, rid, ...rest] = line.split(" ");
    if (kind === "start") reader.start(rid);
    else if (kind === "close") reader.close(rid);
    else reader.reply(rid, ...rest.map(Number));
  }
  console.log(out.join("\n"));
}

main();
