const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class CallLog {
  constructor(k) {
    this.k = k;
    this.start = 0;
    this.held = 0;
    this.items = new Array(k).fill(0);
  }

  add(number) {
    // TODO: your code here
  }

  at(i) {
    return -1;
  }

  drop() {
    return -1;
  }
}

const log = new CallLog(Number(data[1]));
const out = [];
let at = 2;
for (let i = 0; i < Number(data[0]); i++) {
  const op = data[at++];
  if (op === "add") log.add(Number(data[at++]));
  else if (op === "at") out.push(log.at(Number(data[at++])));
  else out.push(log.drop());
}
console.log(out.join("\n"));
