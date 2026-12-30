class Links {
  constructor(draw, length) {
    this.draw = draw;
    this.length = length;
    this.links = new Map(); // clean code -> { target, end }; a code never leaves it
    this.answers = new Map(); // request -> the first answer, null too
  }

  clean(text) {
    return text.toUpperCase().replace(/O/g, "0").replace(/[IL]/g, "1");
  }

  /** A drawn code that no link ever had. */
  fresh() {
    for (let failed = 0; ; ) {
      const code = this.draw(this.length);
      if (!this.links.has(code)) return code;
      failed += 1;
      if (failed === 3) {
        this.length += 1;
        failed = 0;
      }
    }
  }

  create(now, request, target, life, name) {
    if (this.answers.has(request)) return this.answers.get(request);
    let code = name === null ? this.fresh() : this.clean(name);
    if (this.links.has(code)) code = null;
    else this.links.set(code, { target, end: now + life });
    this.answers.set(request, code);
    return code;
  }

  open(now, typed) {
    const link = this.links.get(this.clean(typed));
    if (link === undefined) return "unknown";
    return now < link.end ? link.target : "gone";
  }
}

// ---- The program around your class. ----
const ALPHABET = "0123456789ABCDEFGHJKMNPQRSTUVWXYZ";

/** A fixed list of random codes: the same seed gives the same codes in every run. */
function randomSource(seed, size) {
  let state = seed;
  return (n) => {
    let code = "";
    for (let i = 0; i < n; i++) {
      state = (Math.imul(state, 1103515245) + 12345) & 0x7fffffff; // the last 31 bits
      code += ALPHABET[(state >> 16) % size];
    }
    return code;
  };
}

function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const [seed, size, length] = lines[1].split(" ").map(Number);
  const links = new Links(randomSource(seed, size), length);
  const out = [];
  for (const line of lines.slice(2)) {
    const [kind, now, ...rest] = line.split(" ");
    if (kind === "open") {
      out.push(links.open(Number(now), rest[0]));
    } else {
      const [request, target, life, name] = rest;
      out.push(links.create(Number(now), request, target, Number(life), kind === "name" ? name : null) ?? "taken");
    }
  }
  console.log(out.join("\n"));
}

main();
