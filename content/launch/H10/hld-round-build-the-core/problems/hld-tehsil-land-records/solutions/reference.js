class Down extends Error {}

class Records {
  constructor(nodes, copies, place) {
    Object.assign(this, { nodes, copies, place });
  }

  number = 0; // the last version given out

  homes(doc) {
    const first = this.place(doc);
    return Array.from({ length: this.copies }, (_, i) => this.nodes[(first + i) % this.nodes.length]);
  }

  most(count) {
    return count >= Math.floor(this.copies / 2) + 1;
  }

  /** What `ask` says for each of these homes, without the dead ones. */
  each(homes, ask) {
    const out = [];
    for (const home of homes) {
      try {
        out.push(ask(home));
      } catch (e) {
        if (!(e instanceof Down)) throw e;
      }
    }
    return out;
  }

  putAll(homes, doc, version, text) {
    return this.each(homes, (home) => home.put(doc, version, text)).length;
  }

  read(doc) {
    const answers = this.each(this.homes(doc), (home) => [home, home.get(doc) ?? [0, null]]);
    if (!this.most(answers.length)) return null;
    const [version, text] = answers.map(([, found]) => found).reduce((a, b) => (b[0] > a[0] ? b : a));
    const behind = answers.filter(([, found]) => found[0] < version).map(([home]) => home);
    const sure = answers.length - behind.length + this.putAll(behind, doc, version, text);
    return this.most(sure) ? [version, text] : null;
  }

  save(doc, text, last) {
    const found = this.read(doc);
    if (found === null) return "unavailable";
    if (found[0] !== last) return `conflict ${found[0]}`;
    this.number += 1;
    const sure = this.putAll(this.homes(doc), doc, this.number, text);
    return `${this.most(sure) ? "saved" : "unsure"} ${this.number}`;
  }
}

// ---- The program around your class: it plays the nodes, their deaths and the clerks. ----
class Node {
  constructor() {
    Object.assign(this, { disk: new Map(), dead: false, fate: null });
  }

  get(doc) {
    if (this.dead) throw new Down();
    return this.disk.get(doc) ?? null;
  }

  put(doc, version, text) {
    if (this.dead) throw new Down();
    if (this.fate !== "before") this.disk.set(doc, [version, text]);
    if (this.fate !== null) {
      Object.assign(this, { dead: true, fate: null });
      throw new Down();
    }
  }
}

function main() {
  const [, second, ...calls] = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const [count, copies] = second.split(" ").map(Number);
  const nodes = Array.from({ length: count }, () => new Node());
  const place = (doc) => [...doc].reduce((sum, c) => sum + c.charCodeAt(0), 0) % count;
  const records = new Records([...nodes], copies, place);
  const heard = new Map();
  const out = [];
  for (const call of calls) {
    const [kind, ...w] = call.split(" ");
    const [node, who, doc] = [nodes[Number(w[0])], `${w[0]} ${w[1]}`, w[1]];
    if (kind === "read") {
      const found = records.read(doc);
      if (found !== null) heard.set(who, found[0]);
      out.push(`${doc} ${found === null ? "unavailable" : `${found[0]} ${found[1] ?? "-"}`}`);
    } else if (kind === "save") {
      const answer = records.save(doc, w[2] === "-" ? null : w[2], heard.get(who) ?? 0);
      const [word, version] = answer.split(" ");
      if (word === "saved" || word === "conflict") heard.set(who, Number(version));
      out.push(`${doc} ${answer}`);
    } else if (kind === "look") {
      nodes.forEach(({ disk, dead }, i) => {
        const kept = [...disk.keys()].sort().map((name) => ` ${name}=${disk.get(name)[0]}`);
        out.push(`${i} ${dead ? "dead" : "alive"}${kept.join("")}`);
      });
    } else if (kind === "die") node.dead = true;
    else if (kind === "back") Object.assign(node, { dead: false, fate: null });
    else node.fate = kind;
  }
  if (out.length > 0) console.log(out.join("\n"));
}

main();
