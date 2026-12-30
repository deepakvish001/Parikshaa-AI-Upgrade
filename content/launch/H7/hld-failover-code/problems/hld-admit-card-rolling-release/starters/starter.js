function release(fleet, servers, size, extra, least) {
  // TODO: measure, install batch by batch, check the gate, roll back when needed
  return "released";
}

// ---- The program around your function. ----
class Fleet {
  constructor({ fails, runs }) {
    Object.assign(this, { fails, runs, log: [], calls: 0 });
  }

  /** Puts "new" or "old" on a server; false if the install failed. */
  install(server, version) {
    const old = version === "old";
    const works = old || !this.fails.includes(Number(server.slice(1)));
    this.log.push((old ? "-" : works ? "+" : "!") + server);
    return works;
  }

  /** One { up, requests, errors } for each server, in the order of `names`. */
  measure(names) {
    this.log.push(`?${names.length}`);
    const run = this.runs[Math.min(this.calls, this.runs.length - 1)];
    this.calls += 1;
    return names.map((name) => {
      const [up, requests, errors] = run[Number(name.slice(1)) - 1];
      return { up: up === 1, requests, errors };
    });
  }
}

function main() {
  const [, ...cases] = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const out = [];
  for (const line of cases) {
    const given = JSON.parse(line);
    const fleet = new Fleet(given);
    const servers = Array.from({ length: given.servers }, (_, k) => `s${k + 1}`);
    const result = release(fleet, servers, given.size, given.extra, given.least);
    out.push([...fleet.log, "=", result].join(" "));
  }

  console.log(out.join("\n"));
}

main();
