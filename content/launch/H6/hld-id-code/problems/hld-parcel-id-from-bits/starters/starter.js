class ParcelIds {
  constructor(epoch, machineBits, seqBits, machine) {
    // TODO: the settings, and what the machine remembers
  }

  make(now) {
    return 0n;
  }

  read(id) {
    return [0n, 0n, 0n];
  }

  first(time) {
    return 0n;
  }
}

// ---- The program around your class. ----
function main() {
  const [, settings, ...lines] = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const [epoch, machineBits, seqBits] = settings.split(" ").map(BigInt);
  const machines = new Map();
  const maker = (number) => {
    if (!machines.has(number)) machines.set(number, new ParcelIds(epoch, machineBits, seqBits, number));
    return machines.get(number);
  };

  const office = maker(2n ** machineBits - 1n);
  const ids = [];
  const out = [];
  for (const line of lines) {
    const [kind, ...rest] = line.split(" ");
    const [value, machine] = rest.map(BigInt);
    if (kind === "make") {
      ids.push(maker(machine).make(value));
      out.push(`${ids.at(-1)}`);
    } else if (kind === "read") {
      out.push(office.read(value).join(" "));
    } else {
      const low = office.first(value);
      out.push(`${low} ${ids.filter((x) => x >= low).length}`);
    }
  }

  console.log(out.join("\n"));
}

main();
