const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// codes are strings over the first k letters. Return the new code, or "-".
function freeCode(k, codes) {
  const children = [new Map()];
  const ends = [false];
  for (const code of codes) {
    let node = 0;
    for (const ch of code) {
      let child = children[node].get(ch);
      if (child === undefined) {
        child = children.length;
        children[node].set(ch, child);
        children.push(new Map());
        ends.push(false);
      }
      node = child;
    }
    ends[node] = true;
  }
  const queued = [0];
  const from = [-1];
  const letter = [""];
  for (let head = 0; head < queued.length; head++) {
    for (let c = 0; c < k; c++) {
      const ch = String.fromCharCode(97 + c);
      const child = children[queued[head]].get(ch);
      if (child === undefined) {
        const path = [ch];
        for (let at = head; at > 0; at = from[at]) path.push(letter[at]);
        return path.reverse().join("");
      }
      if (!ends[child]) {
        queued.push(child);
        from.push(head);
        letter.push(ch);
      }
    }
  }
  return "-";
}

const k = Number(data[1]);
console.log(freeCode(k, data.slice(2)));
