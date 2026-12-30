class Workers {
  constructor(total, services) {
    // TODO: the settings, who runs and who waits
  }

  arrive(page, service) {
    return "run";
  }

  finish(page) {
    return null;
  }

  leave(page) {
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const [total, s] = lines[1].split(" ").map(Number);
  const services = new Map();
  for (const line of lines.slice(2, 2 + s)) {
    const [name, ...numbers] = line.split(" ");
    const [keep, most, places] = numbers.map(Number);
    services.set(name, { keep, most, line: places });
  }

  const workers = new Workers(total, services);
  const status = new Map();
  const out = [];
  for (const line of lines.slice(2 + s)) {
    const [kind, page, service] = line.split(" ");
    if (kind === "new") {
      status.set(page, workers.arrive(page, service));
      out.push(`${page} ${status.get(page)}`);
    } else if (status.get(page) === "wait") {
      workers.leave(page);
      out.push(`${page} left`);
    } else if (status.get(page) === "run") {
      const next = workers.finish(page);
      if (next != null) status.set(next, "run");
      out.push(next == null ? `${page} done` : `${page} done ${next}`);
    }
  }

  console.log(out.join("\n"));
}

main();
