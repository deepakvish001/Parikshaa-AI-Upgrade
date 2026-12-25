// Write the class Catalogue here.
class Catalogue {
  tag(copy, label) { return false; }
  untag(copy, label) { return false; }
  withdraw(copy) { return 0; }
  compare(a, b) { return [0, 0, 0]; }
  shared(x, y) { return 0; }
}

const lines = require("fs").readFileSync(0, "utf8").split("\n");
const q = Number(lines[0].split(" ")[1]);
const copies = [null, ...lines[1].split(" ").map((title) => ({ title }))];
const catalogue = new Catalogue();
const out = [];
for (let k = 0; k < q; k++) {
  const [cmd, one, two] = lines[2 + k].split(" ");
  if (cmd === "T") out.push(catalogue.tag(copies[one], two) ? "yes" : "no");
  else if (cmd === "U") out.push(catalogue.untag(copies[one], two) ? "yes" : "no");
  else if (cmd === "W") out.push(catalogue.withdraw(copies[one]));
  else if (cmd === "C") out.push(catalogue.compare(one, two).join(" "));
  else out.push(catalogue.shared(copies[one], copies[two]));
}
console.log(out.join("\n"));
