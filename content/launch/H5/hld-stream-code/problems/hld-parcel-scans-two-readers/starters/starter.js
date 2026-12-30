/** The partition of a key: the sum of its character codes, modulo parts. */
function place(key, parts) {
  return [...key].reduce((sum, c) => sum + c.charCodeAt(0), 0) % parts;
}

class Log {
  constructor(parts) {
    // TODO: the partitions, and what you keep for each group
    this.parts = parts;
  }

  append(key, text) {
    return { partition: place(key, this.parts), offset: 0 };
  }

  join(group, start) {
  }

  read(group, part, limit) {
    return [];
  }

  commit(group) {
  }

  restart(group) {
  }

  lag(group) {
    return 0;
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const log = new Log(Number(lines[1]));
  const out = [];
  for (const line of lines.slice(2)) {
    const [call, name, x, limit] = line.split(" ");
    if (call === "add") {
      const { partition, offset } = log.append(name, x);
      out.push(`${partition} ${offset}`);
    } else if (call === "join") {
      log.join(name, x);
    } else if (call === "read") {
      out.push(log.read(name, Number(x), Number(limit)).join(" ") || "-");
    } else if (call === "commit") {
      log.commit(name);
    } else if (call === "restart") {
      log.restart(name);
    } else {
      out.push(log.lag(name));
    }
  }

  console.log(out.join("\n"));
}

main();
