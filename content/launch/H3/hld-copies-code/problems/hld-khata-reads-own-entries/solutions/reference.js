class Router {
  constructor(n, quiet) {
    this.quiet = quiet;
    this.last = new Map(); // shop -> number of its last entry
    // holds: the largest number reported; heard: the time of the last message; given: reads sent to it
    this.replicas = Array.from({ length: n }, (_, i) => ({ id: i + 1, holds: 0, heard: -Infinity, given: 0 }));
  }

  wrote(shop, number) {
    this.last.set(shop, number);
  }

  report(now, replica, number) {
    const r = this.replicas[replica - 1];
    r.holds = Math.max(r.holds, number);
    r.heard = now;
  }

  read(now, shop) {
    const need = this.last.get(shop) ?? 0;
    let best = null;
    for (const r of this.replicas) {
      const fit = r.holds >= need && now - r.heard <= this.quiet;
      if (fit && (best === null || r.given < best.given)) best = r;
    }
    if (best === null) return 0;
    best.given += 1;
    return best.id;
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const router = new Router(...lines[1].split(" ").map(Number));
  let writes = 0;
  const out = [];
  for (const line of lines.slice(2)) {
    const [kind, now, ...rest] = line.split(" ");
    if (kind === "write") {
      writes += 1;
      router.wrote(rest[0], writes);
    } else if (kind === "report") {
      router.report(Number(now), ...rest.map(Number));
    } else {
      const server = router.read(Number(now), rest[0]);
      out.push(`${rest[0]} ${server ? `replica ${server}` : "primary"}`);
    }
  }
  console.log(out.join("\n"));
}

main();
