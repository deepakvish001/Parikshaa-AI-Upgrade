const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class AutoStand {
  constructor(s, w, stops) {
    // TODO: your code here
  }

  book(t, start, end) {
    // TODO: your code here
    return "";
  }

  where(t, a) {
    // TODO: your code here
    return "";
  }

  earn(a) {
    // TODO: your code here
    return "";
  }
}

let at = 0;
const next = () => data[at++];
const num = () => Number(next());
const [s, k, w, q] = [num(), num(), num(), num()];
const stops = [];
for (let i = 0; i < k; i++) stops.push(num());
const app = new AutoStand(s, w, stops);
const out = [];
for (let i = 0; i < q; i++) {
  const command = next();
  if (command === "BOOK") {
    const t = num(), start = num(), end = num();
    out.push(app.book(t, start, end));
  } else if (command === "WHERE") {
    const t = num(), a = num();
    out.push(app.where(t, a));
  } else {
    out.push(app.earn(num()));
  }
}
console.log(out.join("\n"));
