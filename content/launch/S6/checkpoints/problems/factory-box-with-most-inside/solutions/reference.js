const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return [box number, boxes directly inside].
function busiestBox(log) {
  const held = [0];
  const open = [];
  for (const c of log) {
    if (c === "(") {
      if (open.length) held[open[open.length - 1]]++;
      held.push(0);
      open.push(held.length - 1);
    } else {
      open.pop();
    }
  }
  let best = 1;
  for (let box = 2; box < held.length; box++) if (held[box] > held[best]) best = box;
  return [best, held[best]];
}

console.log(busiestBox(data[0]).join(" "));
