class Ranges {
  constructor(limit) {
    this.limit = limit;
    this.partitions = [{ number: 1, start: 0, meters: [] }]; // from left to right
  }

  /** The place, from the left, of the partition that covers this number. */
  index(meter) {
    let low = 0;
    let high = this.partitions.length;
    while (high - low > 1) {
      const mid = (low + high) >> 1;
      if (this.partitions[mid].start <= meter) low = mid;
      else high = mid;
    }
    return low;
  }

  add(meter) {
    const i = this.index(meter);
    const { number, meters } = this.partitions[i];
    if (meters.includes(meter)) return null;
    meters.push(meter);
    if (meters.length <= this.limit) return null;
    meters.sort((a, b) => a - b);
    const others = meters.splice(Math.floor(meters.length / 2));
    const fresh = { number: this.partitions.length + 1, start: others[0], meters: others };
    this.partitions.splice(i + 1, 0, fresh);
    return [number, fresh.number, fresh.start];
  }

  find(meter) {
    return this.partitions[this.index(meter)].number;
  }

  scan(low, high) {
    return this.partitions.slice(this.index(low), this.index(high) + 1).map((p) => p.number);
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const ranges = new Ranges(Number(lines[1]));
  const out = [];
  for (const line of lines.slice(2)) {
    const [kind, ...words] = line.split(" ");
    const numbers = words.map(Number);
    if (kind === "add") {
      const split = ranges.add(numbers[0]);
      if (split !== null) out.push(`split ${split.join(" ")}`);
    } else if (kind === "find") {
      out.push(`${numbers[0]} ${ranges.find(numbers[0])}`);
    } else {
      out.push(["scan", ...ranges.scan(...numbers)].join(" "));
    }
  }
  console.log(out.join("\n"));
}

main();
