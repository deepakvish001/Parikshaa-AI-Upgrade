const leaf = (card, kilos) => (7919 * card + 104729 * kilos + 13) % 1000000007;

const join = (left, right) => (31337 * left + 65537 * right + 101) % 1000000007;

class Copy {
  constructor(size) {
    this.size = size;
    this.tree = Array(2 * size).fill(0);
    for (let card = 0; card < size; card++) this.tree[size + card] = leaf(card, 0);
    for (let part = size - 1; part > 0; part--) this.mend(part);
  }

  mend(part) {
    this.tree[part] = join(this.tree[2 * part], this.tree[2 * part + 1]);
  }

  put(card, kilos) {
    let part = this.size + card;
    this.tree[part] = leaf(card, kilos);
    while (part > 1) {
      part = Math.floor(part / 2);
      this.mend(part);
    }
  }

  hash(part) {
    return this.tree[part];
  }

  differing(ask) {
    const differs = (part) => ask(part) !== this.tree[part];
    /** The differing cards of a part that is known to differ. */
    const within = (part) => {
      if (part >= this.size) return [part - this.size];
      if (!differs(2 * part)) return within(2 * part + 1); // it can only be the right half
      const cards = within(2 * part);
      return differs(2 * part + 1) ? [...cards, ...within(2 * part + 1)] : cards;
    };
    return differs(1) ? within(1) : [];
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const size = Number(lines[1]);
  const [block, district] = [new Copy(size), new Copy(size)];
  const held = Array(size).fill(0); // what the block office holds
  let asked = 0;
  const ask = (part) => {
    asked += 1;
    return district.hash(part);
  };
  const out = [];
  for (const line of lines.slice(2)) {
    const [kind, ...words] = line.split(" ");
    const [card, kilos] = words.map(Number);
    if (kind === "roots") {
      out.push(`${block.hash(1)} ${district.hash(1)}`);
    } else if (kind === "compare") {
      asked = 0;
      const cards = block.differing(ask);
      out.push(`cards ${cards.join(" ") || "-"}`, `asked ${asked}`);
    } else if (kind === "fix") {
      district.put(card, held[card]);
    } else {
      if (kind !== "district") {
        held[card] = kilos;
        block.put(card, kilos);
      }
      if (kind !== "block") district.put(card, kilos);
    }
  }
  console.log(out.join("\n"));
}

main();
