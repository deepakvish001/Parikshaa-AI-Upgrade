const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// names are in the order the students come. Return one number for each.
function lettersTyped(names) {
  let total = 1;
  for (const s of names) total += s.length;
  const child = new Int32Array(total * 26);
  const pass = new Int32Array(total);
  let used = 1;
  for (const name of names) {
    let node = 0;
    for (let i = 0; i < name.length; i++) {
      const at = node * 26 + name.charCodeAt(i) - 97;
      if (!child[at]) child[at] = used++;
      node = child[at];
      pass[node]++;
    }
  }
  return names.map((name) => {
    let node = 0, stop = 0;
    for (let i = 0; i < name.length; i++) {
      node = child[node * 26 + name.charCodeAt(i) - 97];
      pass[node]--;
      if (!stop && pass[node] === 0) stop = i + 1;
    }
    return stop || name.length;
  });
}

console.log(lettersTyped(data.slice(1)).join(" "));
