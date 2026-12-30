class Desk {
  constructor(cap, life, send) {
    // TODO: keep the settings and what the desk must remember
  }

  choose(user, on, start, end) {
  }

  take(now, id, user, kind) {
    return true;
  }

  run(now, room) {
    return [];
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const [cap, life] = lines[1].split(" ").map(Number);
  const broken = new Set();
  const out = [];
  const desk = new Desk(cap, life, (provider, id) => {
    if (broken.has(provider)) return false;
    out.push(`${id} sent ${provider}`);
    return true;
  });

  for (const line of lines.slice(2)) {
    const [word, ...rest] = line.split(" ");
    if (word === "choose") {
      const [user, on, start, end] = rest;
      desk.choose(user, on === "on", Number(start), Number(end));
    } else if (word === "take") {
      const [now, id, user, kind] = rest;
      out.push(id + (desk.take(Number(now), id, user, kind) ? " queued" : " repeat"));
    } else if (word === "run") {
      out.push(`run ${rest[0]}`);
      for (const { id, reason } of desk.run(Number(rest[0]), Number(rest[1]))) out.push(`${id} dropped ${reason}`);
    } else if (word === "down") {
      broken.add(rest[0]);
    } else {
      broken.delete(rest[0]);
    }
  }

  console.log(out.join("\n"));
}

main();
