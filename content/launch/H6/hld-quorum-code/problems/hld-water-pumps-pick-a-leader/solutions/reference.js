class Controller {
  constructor(me, n, disk, send) {
    Object.assign(this, { me, n, disk, send, state: "follower", voters: new Set() });
  }

  toAll(kind) {
    for (let other = 0; other < this.n; other++) {
      if (other !== this.me) this.send(other, [kind, this.disk.term]);
    }
  }

  wake() {
    if (this.state === "leader") {
      this.toAll("lead");
      return;
    }
    this.disk.term += 1;
    this.disk.voted = this.me;
    this.state = "candidate";
    this.voters = new Set([this.me]);
    this.toAll("ask");
  }

  receive(sender, [kind, t, granted]) {
    const { disk } = this;
    if (t > disk.term) {
      disk.term = t;
      disk.voted = null;
      this.state = "follower";
    }
    if (kind === "ask") {
      const yes = t === disk.term && (disk.voted === null || disk.voted === sender);
      if (yes) disk.voted = sender;
      this.send(sender, ["vote", disk.term, yes]);
    } else if (kind === "vote") {
      if (this.state !== "candidate" || t !== disk.term || !granted) return;
      this.voters.add(sender);
      if (2 * this.voters.size > this.n) {
        this.state = "leader";
        this.toAll("lead");
      }
    } else if (kind === "lead") {
      if (t === disk.term && this.state === "candidate") this.state = "follower";
      this.send(sender, ["heard", disk.term]);
    }
  }
}

// ---- The program around your class. ----
const words = (message) => message.map((x) => (x === true ? "yes" : x === false ? "no" : x)).join(" ");

function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const n = Number(lines[1]);
  const waiting = [];
  let sent = [];
  const disks = Array.from({ length: n }, () => ({ term: 0, voted: null }));
  const start = (i) => new Controller(i, n, disks[i], (to, message) => sent.push({ source: i, to, message }));
  const nodes = disks.map((_, i) => start(i));
  const out = [];
  for (const line of lines.slice(2)) {
    const [kind, x] = line.split(" ");
    let i = Number(x);
    let head = kind;
    sent = [];
    if (kind === "wake") {
      nodes[i].wake();
    } else if (kind === "crash") {
      nodes[i] = start(i);
    } else if (waiting.length === 0) {
      out.push("no message");
      continue;
    } else {
      const place = i % waiting.length;
      const { source, to, message } = kind === "copy" ? waiting[place] : waiting.splice(place, 1)[0];
      if (kind === "lose") {
        out.push(`lost ${words(message)} from ${source} to ${to}`);
        continue;
      }
      i = to;
      head = `${words(message)} from ${source}`;
      nodes[i].receive(source, message);
    }
    waiting.push(...sent);
    const row = [head, `${i} ${nodes[i].state} term ${disks[i].term}`];
    out.push([...row, ...sent.map(({ to, message }) => `to ${to}: ${words(message)}`)].join(" | "));
  }
  console.log(out.join("\n"));
}

main();
