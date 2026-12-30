class Phone {
  constructor(me, p) {
    Object.assign(this, { me, p, versions: [] });
  }

  edit(dish) {
    const counts = Array.from({ length: this.p }, (_, i) => Math.max(0, ...this.versions.map((known) => known.counts[i])));
    counts[this.me] += 1;
    this.versions = [{ dish, counts }];
  }

  receive(versions) {
    // b knows of every edit that a knows of: a is older than b, or the same version.
    const covered = (a, b) => a.counts.every((count, i) => count <= b.counts[i]);
    for (const version of versions) {
      if (this.versions.some((mine) => covered(version, mine))) continue;
      this.versions = [...this.versions.filter((mine) => !covered(mine, version)), version];
    }
  }

  held() {
    return this.versions;
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const p = Number(lines[1]);
  const phones = Array.from({ length: p }, (_, i) => new Phone(i, p));
  const copy = (versions) => versions.map(({ dish, counts }) => ({ dish, counts: [...counts] }));
  const byCounts = (a, b) => {
    const at = a.counts.findIndex((count, i) => count !== b.counts[i]);
    if (at >= 0) return a.counts[at] - b.counts[at];
    return a.dish < b.dish ? -1 : a.dish > b.dish ? 1 : 0;
  };
  const messages = new Map();
  const out = [];
  for (const line of lines.slice(2)) {
    const [kind, i, word] = line.split(" ");
    const phone = phones[Number(i)];
    if (kind === "send") {
      messages.set(word, copy(phone.held()));
      continue;
    }
    if (kind === "edit") phone.edit(word);
    else phone.receive(copy(messages.get(word)));
    const rows = copy(phone.held()).sort(byCounts);
    out.push(`${i} ${rows.map(({ dish, counts }) => `${dish} ${counts.join(",")}`).join(" | ") || "nothing"}`);
  }
  console.log(out.join("\n"));
}

main();
