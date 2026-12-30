class Links {
  constructor(draw, length) {
    // TODO: keep what you need
  }

  create(now, request, target, life, name) {
    return null;
  }

  open(now, typed) {
    return "unknown";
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
