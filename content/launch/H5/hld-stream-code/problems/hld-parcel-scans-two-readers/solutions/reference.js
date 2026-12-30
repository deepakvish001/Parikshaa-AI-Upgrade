/** The partition of a key: the sum of its character codes, modulo parts. */
function place(key, parts) {
  return [...key].reduce((sum, c) => sum + c.charCodeAt(0), 0) % parts;
}

class Log {
  constructor(parts) {
    this.rows = Array.from({ length: parts }, () => []);
    this.groups = new Map(); // group -> { at, saved }, each with one offset for each partition
  }

  append(key, text) {
    const partition = place(key, this.rows.length);
    const offset = this.rows[partition].push(text) - 1;
    return { partition, offset };
  }

  join(group, start) {
    const first = this.rows.map((row) => (start === "new" ? row.length : 0));
    this.groups.set(group, { at: first, saved: [...first] });
  }

  read(group, part, limit) {
    const { at } = this.groups.get(group);
    const texts = this.rows[part].slice(at[part], at[part] + limit);
    at[part] += texts.length;
    return texts;
  }

  commit(group) {
    const own = this.groups.get(group);
    own.saved = [...own.at];
  }

  restart(group) {
    const own = this.groups.get(group);
    own.at = [...own.saved];
  }

  lag(group) {
    const { saved } = this.groups.get(group);
    return this.rows.reduce((sum, row, part) => sum + row.length - saved[part], 0);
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
