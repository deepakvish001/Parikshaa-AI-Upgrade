class ParcelIds {
  constructor(epoch, machineBits, seqBits, machine) {
    Object.assign(this, { epoch, machineBits, seqBits, machine, last: null, seq: 0n });
  }

  make(now) {
    this.seq = now === this.last ? this.seq + 1n : 0n;
    this.last = now;
    return this.first(now) | (this.machine << this.seqBits) | this.seq;
  }

  read(id) {
    const seq = id & ((1n << this.seqBits) - 1n);
    const machine = (id >> this.seqBits) & ((1n << this.machineBits) - 1n);
    const time = id >> (this.machineBits + this.seqBits);
    return [time + this.epoch, machine, seq];
  }

  first(time) {
    return (time - this.epoch) << (this.machineBits + this.seqBits);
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
