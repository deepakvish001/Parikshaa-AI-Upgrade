class Surge {
  constructor(window, hold, step, cap, near) {
    // TODO: the settings, and what must be remembered
    this.near = near;
  }

  ping(now, at, cab, area) {
  }

  ask(now, area, rider) {
    return 100;
  }

  tick(now) {
    return Object.fromEntries(Object.keys(this.near).map((area) => [area, 100]));
  }
}

// ---- The program around your class: it plays the riders and the slow network of the cabs. ----
function main() {
  const [, first, ...calls] = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const { window, hold, step, cap, near } = JSON.parse(first);
  const surge = new Surge(window, hold, step, cap, near);
  const out = [];
  for (const call of calls) {
    const [kind, time, ...w] = call.split(" ");
    const now = Number(time);
    if (kind === "ping") surge.ping(now, Number(w[0]), w[1], w[2] === "-" ? null : w[2]);
    else if (kind === "ask") out.push(`${w[1]} ${surge.ask(now, w[0], w[1])}`);
    else {
      const prices = surge.tick(now);
      out.push(["tick", now, ...Object.keys(prices).sort().map((area) => `${area}=${prices[area]}`)].join(" "));
    }
  }

  if (out.length > 0) console.log(out.join("\n"));
}

main();
