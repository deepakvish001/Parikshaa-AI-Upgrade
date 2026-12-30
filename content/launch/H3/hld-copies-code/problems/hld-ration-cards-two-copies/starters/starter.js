const leaf = (card, kilos) => (7919 * card + 104729 * kilos + 13) % 1000000007;

const join = (left, right) => (31337 * left + 65537 * right + 101) % 1000000007;

class Copy {
  constructor(size) {
    // TODO: the hashes of all parts, when every card has 0 kilos
    this.size = size;
  }

  put(card, kilos) {
  }

  hash(part) {
    return 0;
  }

  differing(ask) {
    return [];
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
