class Sink {
  write(line) {
    throw new Error("write write in your class");
  }
}

class LineFormat {
  format(level, text) {
    throw new Error("write format in your class");
  }
}

class PlainFormat extends LineFormat {
  format(level, text) {
    return ""; // TODO
  }
}

class ShortFormat extends LineFormat {
  format(level, text) {
    return "";
  }
}

class Logger {
  attach(sink, format, least) {}
  log(level, text) {
    return 0;
  }
}

class RollingFile extends Sink {
  constructor(limit, keep) {
    super();
  }

  write(line) {}
  files() {
    return [];
  }
}

// ---- The program around your classes. ----
const out = [];

class Console extends Sink {
  write(line) {
    out.push("> " + line);
  }
}

class CountFormat extends LineFormat {
  calls = 0;
  format(level, text) {
    return `#${++this.calls} ${text}`;
  }
}

const loggers = { a: new Logger(), b: new Logger() };
const sinks = new Map([["console", new Console()]]);
const formats = { plain: new PlainFormat(), short: new ShortFormat(), count: new CountFormat() };
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
for (const row of rows.slice(1)) {
  const [what, name, x, y, ...rest] = row.trim().split(" ");
  if (what === "log") {
    const taken = loggers[name].log(x, [y, ...rest].join(" "));
    out.push(taken);
  } else if (what === "attach") loggers[name].attach(sinks.get(x), formats[y], rest[0]);
  else if (what === "file") sinks.set(name, new RollingFile(Number(x), Number(y)));
  else {
    const files = sinks.get(name).files();
    for (const lines of files) {
      out.push(lines.join(" | ") || "-");
      lines.length = 0;
    }

    files.length = 0;
  }
}

console.log(out.join("\n"));
