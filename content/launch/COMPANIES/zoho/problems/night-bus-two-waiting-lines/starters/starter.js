const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);


class BusDesk {
  constructor(n, w) {
    // TODO: your code here
  }


  book(name, old) {
    // TODO: your code here
    return "";
  }

  cancel(i) {
    // TODO: your code here
    return "";
  }

  status(i) {
    // TODO: your code here
    return "";
  }

  at(k) {
    // TODO: your code here
    return "";
  }

  report() {
    // TODO: your code here
    return "";
  }
}

let at = 0;
const next = () => data[at++];
const num = () => Number(next());
const [n, w, q] = [num(), num(), num()];
const desk = new BusDesk(n, w);
const out = [];
for (let i = 0; i < q; i++) {
  const command = next();
  if (command === "BOOK") {
    const name = next();
    out.push(desk.book(name, num()));
  } else if (command === "CANCEL") {
    out.push(desk.cancel(num()));
  } else if (command === "STATUS") {
    out.push(desk.status(num()));
  } else if (command === "AT") {
    out.push(desk.at(num()));
  } else {
    out.push(desk.report());
  }
}
console.log(out.join("\n"));
