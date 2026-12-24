const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// notes holds 0 and 1. Return the parent of spot 1, spot 2, ...
function spotParents(notes) {
  const parent = [];
  const waiting = [0];
  for (const x of notes) {
    const owner = waiting.pop();
    if (x === 1) {
      parent.push(owner);
      waiting.push(parent.length, parent.length);
    }
  }
  return parent;
}

console.log(spotParents(data.slice(1)).join(" "));
