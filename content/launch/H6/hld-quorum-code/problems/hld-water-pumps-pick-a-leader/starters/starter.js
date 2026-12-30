class Controller {
  constructor(me, n, disk, send) {
    this.state = "follower";
    // TODO: keep what you need
  }

  wake() {
  }

  receive(sender, message) {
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
