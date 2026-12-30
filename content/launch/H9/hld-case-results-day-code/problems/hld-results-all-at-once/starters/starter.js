class Site {
  constructor(opening) {
    // TODO: what the site must remember
  }

  put(no, roll, text, start) {
  }

  promise(last, until) {
  }

  ask(now, roll) {
    return "origin";
  }
}

// ---- The program around your class: the office and the way to the sites. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const [count, opening] = lines[1].split(" ").map(Number);
  const sites = Array.from({ length: count }, () => new Site(opening));
  const written = [];
  const out = [];
  for (const line of lines.slice(2)) {
    const [kind, ...rest] = line.split(" ");
    if (kind === "write") {
      written.push({ roll: Number(rest[0]), text: rest[1], start: Number(rest[2]) });
      continue;
    }

    const [a, b, c] = rest.map(Number);
    if (kind === "bring") {
      const { roll, text, start } = written[b - 1];
      sites[a - 1].put(b, roll, text, start);
    } else if (kind === "promise") {
      sites[a - 1].promise(b, c);
    } else {
      out.push(sites[b - 1].ask(a, c));
    }
  }

  console.log(out.join("\n"));
}

main();
