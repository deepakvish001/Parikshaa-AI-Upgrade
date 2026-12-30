class TollIds {
  constructor(epoch, boothBits, seqBits, booth, slip) {
    Object.assign(this, { epoch, boothBits, seqBits, booth, slip, last: null, seq: 0n });
  }

  make(now) {
    if (this.last === null || now > this.last) {
      this.last = now;
      this.seq = 0n;
    } else if (this.last - now > this.slip) {
      return -(this.last - now);
    } else if (this.seq + 1n === 1n << this.seqBits) {
      return -(this.last + 1n - now);
    } else {
      this.seq += 1n;
    }
    const high = ((this.last - this.epoch) << this.boothBits) | this.booth;
    return (high << this.seqBits) | this.seq;
  }
}

// ---- The program around your class. ----
function main() {
  const [, settings, ...lines] = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const [epoch, boothBits, seqBits, slip] = settings.split(" ").map(BigInt);
  const booths = new Map();
  const out = [];
  for (const line of lines) {
    const [booth, now] = line.split(" ").map(BigInt);
    if (!booths.has(booth)) booths.set(booth, new TollIds(epoch, boothBits, seqBits, booth, slip));
    const answer = booths.get(booth).make(now);
    out.push(answer >= 0 ? `${answer}` : `wait ${-answer}`);
  }
  console.log(out.join("\n"));
}

main();
