class Router {
  constructor(slow, badFor, goodFor, hold) {
    Object.assign(this, { slow, badFor, goodFor, hold, serving: "home", moved: 0 });
    // since: the check that began this run of good or bad ones
    this.regions = { home: { good: null, since: 0 }, second: { good: null, since: 0 } };
  }

  take(now, name, ms) {
    const region = this.regions[name];
    const good = ms !== null && ms <= this.slow;
    if (good !== region.good) Object.assign(region, { good, since: now });
  }

  route(now, home, second) {
    this.take(now, "home", home);
    this.take(now, "second", second);
    const other = this.serving === "home" ? "second" : "home";
    const [here, there] = [this.regions[this.serving], this.regions[other]];
    const escape = !here.good && now - here.since >= this.badFor;
    const back = other === "home" && now - there.since >= this.goodFor && now - this.moved >= this.hold;
    if (there.good && (escape || back)) {
      this.serving = other;
      this.moved = now;
    }
    return this.serving;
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
