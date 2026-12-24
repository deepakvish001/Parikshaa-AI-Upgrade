const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class RideSearch {
  constructor() {
    this.rides = new Map();
    this.best = new Map();
  }
  ride(place) {
    const total = (this.rides.get(place) || 0) + 1;
    this.rides.set(place, total);
    for (let end = 1; end <= place.length; end++) {
      const key = place.slice(0, end);
      let top = this.best.get(key);
      if (!top) this.best.set(key, (top = []));
      const old = top.indexOf(place);
      if (old >= 0) top.splice(old, 1);
      let at = 0;
      while (at < top.length && this.rides.get(top[at]) > total) at++;
      top.splice(at, 0, place);
      if (top.length > 3) top.pop();
    }
    return total;
  }
  suggest(prefix) {
    return this.best.get(prefix) || [];
  }
}

const search = new RideSearch();
const out = [];
for (let i = 0; i < Number(data[0]); i++) {
  const op = data[1 + 2 * i];
  const word = data[2 + 2 * i];
  if (op === "R") out.push(search.ride(word));
  else out.push(search.suggest(word).join(" ") || "-");
}
console.log(out.join("\n"));
