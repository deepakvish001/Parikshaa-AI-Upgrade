const line = require("fs").readFileSync(0, "utf8").split("\n")[0].trim();

// 6 legal balls make an over; the part after the dot is the legal balls of the over being bowled.
function oversText(legal) {
  return Math.floor(legal / 6) + "." + (legal % 6);
}

let runs = 0, wickets = 0, legal = 0;
for (const tok of line.split(" ")) {
  if (wickets === 10) break; // all out: the rest of the line does not count
  if (tok === "W") {
    wickets++;
    legal++;
  } else if (tok === "wd") {
    runs += 1;
  } else if (tok[0] === "n") {
    runs += 1;
    if (tok.length === 3) runs += tok.charCodeAt(2) - 48;
  } else {
    runs += tok.charCodeAt(0) - 48;
    legal++;
  }
}
process.stdout.write(runs + "/" + wickets + " " + oversText(legal) + "\n");
