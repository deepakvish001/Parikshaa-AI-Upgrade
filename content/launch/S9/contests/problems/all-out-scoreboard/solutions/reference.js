const events = require("fs").readFileSync(0, "utf8").trim();

function finalScore(events) {
  let home = 7, away = 7, ours = 0, theirs = 0;
  for (const e of events) {
    if (e === "W") {
      away--;
      ours++;
      home = Math.min(7, home + 1);
      if (away === 0) {
        ours += 2;
        away = 7;
      }
    } else {
      home--;
      theirs++;
      away = Math.min(7, away + 1);
      if (home === 0) {
        theirs += 2;
        home = 7;
      }
    }
  }
  return [ours, theirs];
}

console.log(finalScore(events).join(" "));
