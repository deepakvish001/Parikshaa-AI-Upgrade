class Matcher {
  constructor(reach, wait, fresh) {
    // TODO: the settings, and what you remember of drivers, rides and offers
  }

  at(now, driver, x, y) {
  }

  ask(now, ride, x, y) {
    return [];
  }

  yes(now, driver, ride) {
    return false;
  }

  no(now, driver, ride) {
    return [];
  }

  done(now, driver) {
  }

  tick(now) {
    return [];
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const matcher = new Matcher(...lines[1].split(" ").map(Number));
  const out = [];
  const show = (now, offers) => {
    for (const { ride, driver } of offers) out.push(`${now} ${ride} ${driver === null ? "nobody" : `offered ${driver}`}`);
  };

  let clock = -1;
  for (const line of lines.slice(2)) {
    const [word, ...numbers] = line.split(" ");
    const [now, ...rest] = numbers.map(Number);
    while (clock < now) {
      clock += 1;
      show(clock, matcher.tick(clock));
    }

    if (word === "at") matcher.at(now, ...rest);
    else if (word === "ask") show(now, matcher.ask(now, ...rest));
    else if (word === "no") show(now, matcher.no(now, ...rest));
    else if (word === "done") matcher.done(now, ...rest);
    else {
      const [driver, ride] = rest;
      out.push(`${now} ${ride} ${matcher.yes(now, driver, ride) ? "taken" : "late"} ${driver}`);
    }
  }

  console.log(out.join("\n"));
}

main();
