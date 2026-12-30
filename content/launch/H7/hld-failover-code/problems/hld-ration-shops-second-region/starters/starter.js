class Router {
  constructor(slow, badFor, goodFor, hold) {
    // TODO: the settings, and what you know of each region
  }

  route(now, home, second) {
    return "home";
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const router = new Router(...lines[1].split(" ").map(Number));
  const result = (word) => (word === "x" ? null : Number(word));
  let before = "home";
  const out = [];
  for (const line of lines.slice(2)) {
    const [now, home, second] = line.split(" ");
    const region = router.route(Number(now), result(home), result(second));
    out.push(`${now} ${region}${region === before ? "" : " moved"}`);
    before = region;
  }

  console.log(out.join("\n"));
}

main();
