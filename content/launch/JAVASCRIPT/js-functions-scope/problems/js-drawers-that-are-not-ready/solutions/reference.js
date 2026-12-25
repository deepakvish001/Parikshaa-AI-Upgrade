const lines = require("fs").readFileSync(0, "utf8").split("\n");

function* letDrawer(value) {
  yield () => box;
  let box;
  yield;
  box = value;
  yield;
}
function* constDrawer(value) {
  yield () => box;
  const box = value;
  yield;
}
function* varDrawer(value) {
  yield () => box;
  var box = value;
  yield;
}
function* tornDrawer() {
  yield () => box.label;
  const box = null;
  yield;
}

function makeWatcher(readers) {
  const waiting = readers.map(() => false);
  return function check() {
    const words = readers.map((read, i) => {
      let word;
      try {
        const value = read();
        word = value === undefined ? "empty" : "=" + String(value);
      } catch (error) {
        word = error instanceof ReferenceError ? "later" : "broken";
      }
      const opened = waiting[i] && word !== "later";
      waiting[i] = word === "later";
      return opened ? word + "*" : word;
    });
    return words.join(" ");
  };
}

const kinds = { let: letDrawer, const: constDrawer, var: varDrawer, torn: tornDrawer };
const special = { null: null, false: false, nan: NaN, blank: "" };
const [d, q] = lines[0].split(" ").map(Number);
const drawers = [];
const readers = [];
for (let i = 1; i <= d; i++) {
  const [kind, text] = lines[i].trim().split(" ");
  const drawer = kinds[kind](text in special ? special[text] : Number(text));
  drawers.push(drawer);
  readers.push(drawer.next().value);
}
const watchers = [makeWatcher(readers), makeWatcher(readers)];
const out = [];
for (let i = d + 1; i <= d + q; i++) {
  const [op, x] = lines[i].trim().split(" ");
  if (op === "step") drawers[Number(x) - 1].next();
  else out.push(watchers[Number(x) - 1]());
}
console.log(out.join("\n"));
