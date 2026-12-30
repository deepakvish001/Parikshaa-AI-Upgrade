const FAILED = Symbol("failed"); // the answer for each key of a call that failed

class Loader {
  constructor(fetch, limit) {
    // TODO: what does the loader keep between two ticks?
  }

  ask(key, reply) {
  }

  tick() {
  }
}

// ---- The program around your class. ----
function main() {
  const [, limit, ...lines] = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const names = new Map();
  const out = [];
  let made = 0;
  let broken = 0;

  const loader = new Loader((keys) => {
    out.push(["call", ...keys].join(" "));
    made += 1;
    if (made === broken) return null;
    return [...new Set(keys)].sort().filter((key) => names.has(key)).map((key) => [key, names.get(key)]);
  }, Number(limit));

  /** An ask of a notice. With a second key, its reply asks for that one. */
  function ask(notice, key, second) {
    loader.ask(key, (answer) => {
      out.push(`${notice} ${answer === FAILED ? "failed" : answer ?? "unknown"}`);
      if (second !== undefined) ask(notice, second);
    });
  }

  for (const line of lines) {
    const [word, ...rest] = line.split(" ");
    if (word === "set") names.set(rest[0], rest[1]);
    else if (word === "drop") names.delete(rest[0]);
    else if (word === "ask") ask(...rest);
    else if (word === "fail") broken = Number(rest[0]);
    else {
      made = 0;
      loader.tick();
      broken = 0;
    }
  }

  console.log(out.join("\n"));
}

main();
