// Write makeChild, find, change and remove here.
function makeChild(parent) {}
function find(obj, key) {}
function change(obj, key, d) {}
function remove(obj, key) {}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/);
let pos = 0;
const next = () => data[pos++];
const q = Number(next());
const objects = [null, {}];
const stored = new Set();
const seen = (obj, key) => (stored.has(key) && obj[key] !== Object.prototype[key] ? obj[key] : "none");
const out = [];
for (let t = 0; t < q; t++) {
  const op = next();
  const obj = objects[Number(next())];
  if (op === "new") {
    objects.push(makeChild(obj));
    continue;
  }
  const key = next();
  if (op === "set") {
    stored.add(key);
    obj[key] = Number(next());
  } else if (op === "add") {
    change(obj, key, Number(next()));
    out.push(String(seen(obj, key)));
  } else if (op === "del") {
    const removed = remove(obj, key) ? 1 : 0;
    out.push(removed + " " + seen(obj, key));
  } else {
    const found = find(obj, key);
    out.push(found ? obj[key] + " " + found[0] + " " + found[1] : "none");
  }
}
process.stdout.write((out.length ? out.join("\n") : "done") + "\n");
