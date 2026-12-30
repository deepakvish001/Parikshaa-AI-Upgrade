class Surge {
  constructor(window, hold, step, cap, near) {
    Object.assign(this, { window, hold, step, cap, near });
    this.price = Object.fromEntries(Object.keys(near).map((area) => [area, 100]));
    this.cabs = new Map(); // cab: the one ping that matters
    this.visits = new Map(); // area and rider: the last time they asked, and their promise
  }

  ping(now, at, cab, area) {
    const last = this.cabs.get(cab);
    if (last === undefined || at >= last.at) this.cabs.set(cab, { at, area });
  }

  ask(now, area, rider) {
    const who = `${area} ${rider}`;
    if (!this.visits.has(who)) this.visits.set(who, { area, since: -Infinity });
    const visit = this.visits.get(who);
    visit.asked = now;
    if (now >= visit.since + this.hold) Object.assign(visit, { since: now, percent: this.price[area] });
    return visit.percent;
  }

  /** Counts by area, its own twice and each neighbour's once. */
  mix(places) {
    const own = Object.fromEntries(Object.keys(this.near).map((area) => [area, 0]));
    for (const { area } of places) own[area] += 1;
    return Object.fromEntries(Object.keys(own).map((area) => [area, this.near[area].reduce((sum, b) => sum + own[b], 2 * own[area])]));
  }

  tick(now) {
    const old = now - this.window;
    const demand = this.mix([...this.visits.values()].filter(({ asked }) => asked > old));
    const supply = this.mix([...this.cabs.values()].filter(({ at, area }) => at > old && area !== null));
    for (const area of Object.keys(this.near)) {
      let target = 100;
      if (demand[area] > supply[area]) target = supply[area] === 0 ? this.cap : Math.min(this.cap, Math.floor((100 * demand[area]) / supply[area]));
      const distance = target - this.price[area];
      this.price[area] += Math.sign(distance) * Math.min(this.step, Math.ceil(Math.abs(distance) / 2));
    }
    return { ...this.price };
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
