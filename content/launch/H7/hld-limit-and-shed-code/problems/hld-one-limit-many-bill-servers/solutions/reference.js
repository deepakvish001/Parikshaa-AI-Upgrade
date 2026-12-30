class Server {
  constructor(number, n, limit, window) {
    const first = Math.floor(limit / n) + (number < limit % n ? 1 : 0);
    Object.assign(this, { number, window, first, begun: -1 });
  }

  /** Every method comes here first: a new window starts with new passes and no payments. */
  turn(now) {
    const begun = Math.floor(now / this.window);
    if (begun === this.begun) return;
    this.begun = begun;
    this.passes = this.first;
    this.came = 0;
  }

  allow(now) {
    this.turn(now);
    this.came += 1;
    if (this.passes === 0) return false;
    this.passes -= 1;
    return true;
  }

  report(now) {
    this.turn(now);
    return { passes: this.passes, need: 1 + this.came };
  }

  learn(now, reports) {
    const sum = (list) => list.reduce((a, b) => a + b, 0);
    const pool = sum(reports.map(([, { passes }]) => passes));
    const total = sum(reports.map(([, { need }]) => need));
    const shares = reports.map(([, { need }]) => Math.floor((pool * need) / total));
    const over = pool - sum(shares);
    const mine = reports.findIndex(([number]) => number === this.number);
    this.passes = shares[mine] + (mine < over ? 1 : 0);
    this.came = 0;
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const [n, limit, window] = lines[1].split(" ").map(Number);
  const servers = Array.from({ length: n }, (_, i) => new Server(i, n, limit, window));
  const out = [];
  for (const line of lines.slice(2)) {
    const [kind, ...words] = line.split(" ");
    const [now, ...present] = words.map(Number);
    if (kind === "pay") {
      const [number] = present;
      out.push(`${number} ${servers[number].allow(now) ? "sent" : "refused"}`);
    } else {
      const reports = present.map((i) => [i, servers[i].report(now)]);
      for (const i of present) servers[i].learn(now, [...reports]);
    }
  }
  console.log(out.join("\n"));
}

main();
