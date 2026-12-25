// Write the class Trolley here.
class Trolley {
  constructor(limit) {}
  put(code, width) { return []; }
  read(code) { return -1; }
  star(code) { return false; }
  codes() { return []; }
}

const lines = require("fs").readFileSync(0, "utf8").split("\n");
const [limit, q] = lines[0].split(" ").map(Number);
const trolley = new Trolley(limit);
const out = [];
for (let i = 1; i <= q; i++) {
  const [cmd, code, width] = lines[i].split(" ");
  if (cmd === "put") {
    const fallen = trolley.put(Number(code), Number(width));
    out.push(fallen.length ? fallen.join(" ") : "none");
  } else if (cmd === "read") out.push(trolley.read(Number(code)));
  else out.push(trolley.star(Number(code)) ? "yes" : "no");
}
const left = trolley.codes();
out.push(left.length ? left.join(" ") : "none");
console.log(out.join("\n"));
