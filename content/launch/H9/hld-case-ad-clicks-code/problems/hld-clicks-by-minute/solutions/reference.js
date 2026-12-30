class Clicks {
  constructor(wait, keep) {
    this.wait = wait;
    this.keep = keep;
    this.ids = new Set(); // every id that was ever counted
    this.phones = new Map(); // phone -> its counted clicks and its fake spans
    this.places = new Map(); // "minute/ad" -> { minute, ad, count, sent }: what is true now, what the office was last told
    this.changed = new Set(); // places touched since they were last looked at
  }

  phone(name) {
    if (!this.phones.has(name)) this.phones.set(name, { clicks: [], spans: [] });
    return this.phones.get(name);
  }

  /** Every change of a count goes through here, so none is missed by the next close. */
  move({ at, ad }, step) {
    const minute = Math.floor(at / 60);
    const key = `${minute}/${ad}`;
    if (!this.places.has(key)) this.places.set(key, { minute, ad, count: 0, sent: 0 });
    const place = this.places.get(key);
    place.count += step;
    this.changed.add(place);
  }

  click(now, id, phone, ad, at) {
    if (this.ids.has(id) || now - at > this.keep) return false;
    const { clicks, spans } = this.phone(phone);
    if (spans.some(({ start, end }) => start <= at && at <= end)) return false;
    this.ids.add(id);
    clicks.push({ at, ad });
    this.move({ at, ad }, 1);
    return true;
  }

  fraud(phone, start, end) {
    const record = this.phone(phone);
    record.spans.push({ start, end });
    const fake = ({ at }) => start <= at && at <= end;
    for (const click of record.clicks) if (fake(click)) this.move(click, -1);
    record.clicks = record.clicks.filter((click) => !fake(click));
  }

  live(ad, minute) {
    return this.places.get(`${minute}/${ad}`)?.count ?? 0;
  }

  close(now) {
    const ready = [...this.changed].filter(({ minute }) => now >= 60 * (minute + 1) + this.wait);
    ready.sort((a, b) => a.minute - b.minute || (a.ad < b.ad ? -1 : 1));
    const lines = [];
    for (const place of ready) {
      this.changed.delete(place);
      if (place.count === place.sent) continue;
      place.sent = place.count;
      lines.push({ minute: place.minute, ad: place.ad, count: place.count });
    }
    return lines;
  }

  bill(ad, first, last) {
    let sum = 0;
    for (let minute = first; minute <= last; minute++) sum += this.places.get(`${minute}/${ad}`)?.sent ?? 0;
    return sum;
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const clicks = new Clicks(...lines[1].split(" ").map(Number));
  const out = [];
  for (const line of lines.slice(2)) {
    const [what, ...w] = line.split(" ");
    if (what === "click") {
      out.push(clicks.click(Number(w[0]), w[1], w[2], w[3], Number(w[4])) ? "counted" : "skipped");
    } else if (what === "fraud") {
      clicks.fraud(w[0], Number(w[1]), Number(w[2]));
    } else if (what === "live") {
      out.push(clicks.live(w[0], Number(w[1])));
    } else if (what === "close") {
      const sent = clicks.close(Number(w[0])).map(({ minute, ad, count }) => `${minute}/${ad}=${count}`);
      out.push(`sent ${sent.join(" ") || "nothing"}`);
    } else {
      out.push(clicks.bill(w[0], Number(w[1]), Number(w[2])));
    }
  }
  console.log(out.join("\n"));
}

main();
