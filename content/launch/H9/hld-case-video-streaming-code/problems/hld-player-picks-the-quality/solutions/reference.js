class Player {
  constructor(rates, length, low, high, calm) {
    Object.assign(this, { rates, length, low, high, calm });
    this.reserve = 0;
    this.seen = 0;
    this.asked = 0;
    this.pieces = []; // the last three that arrived
    this.last = 0;
    this.count = 0;
  }

  /** Brings the reserve up to date: the video has played since the last call. */
  playUntil(now) {
    this.reserve = Math.max(0, this.reserve - (now - this.seen));
    this.seen = now;
  }

  goal(top) {
    const kbits = this.pieces.reduce((sum, piece) => sum + piece.kbits, 0);
    const ms = this.pieces.reduce((sum, piece) => sum + piece.ms, 0);
    const speed = Math.floor((kbits * 1000) / ms);
    let best = 0;
    for (let q = 0; q <= top; q++) if (this.rates[q] * 5 <= speed * 4) best = q;
    return best;
  }

  pick(now, top) {
    this.playUntil(now);
    this.asked = now;
    this.last = this.decide(top);
    return this.last;
  }

  decide(top) {
    const { count, last } = this;
    this.count = 0;
    if (this.pieces.length === 0 || this.reserve < this.low) return 0;
    const goal = this.goal(top);
    if (goal > last) {
      if (count + 1 === this.calm) return last + 1;
      this.count = count + 1;
      return last;
    }
    return goal < last && this.reserve >= this.high && last <= top ? last : goal;
  }

  got(now, kbits) {
    this.playUntil(now);
    this.reserve += this.length;
    this.pieces.push({ kbits, ms: now - this.asked });
    if (this.pieces.length > 3) this.pieces.shift();
  }
}

// ---- The program around your class: the clock and the network. ----
/** The ms at which a piece asked for at `now` has arrived whole. */
function arrival(net, now, kbits) {
  let bits = kbits * 1000;
  while (net.length > 1 && net[1].at <= now) net.shift();
  while (net.length > 1 && bits > (net[1].at - now) * net[0].kbps) {
    bits -= (net[1].at - now) * net[0].kbps;
    now = net[1].at;
    net.shift();
  }
  return now + Math.ceil(bits / net[0].kbps);
}

function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const [secs, low, high, calm] = lines[1].split(" ").map(Number);
  const rates = lines[2].split(" ").map(Number);
  const player = new Player([...rates], secs * 1000, low, high, calm);
  const net = [];
  const out = [];
  let now = 0;
  for (const line of lines.slice(3)) {
    const [kind, ...rest] = line.split(" ");
    const [a, b] = rest.map(Number);
    if (kind === "net") {
      net.push({ at: a, kbps: b });
      continue;
    }
    now += a;
    const quality = player.pick(now, b);
    out.push(`${now} ${quality}`);
    const kbits = rates[quality] * secs;
    now = arrival(net, now, kbits);
    player.got(now, kbits);
  }
  console.log(out.join("\n"));
}

main();
