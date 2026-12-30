class Clicks {
  constructor(wait, keep) {
    // TODO: what is true now, and what the office was told
  }

  click(now, id, phone, ad, at) {
    return true;
  }

  fraud(phone, start, end) {
  }

  live(ad, minute) {
    return 0;
  }

  close(now) {
    return [];
  }

  bill(ad, first, last) {
    return 0;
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
