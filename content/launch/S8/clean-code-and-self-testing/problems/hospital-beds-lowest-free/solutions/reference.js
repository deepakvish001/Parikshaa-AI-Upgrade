const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// kinds[i] is "A" or "L". Return the bed of every arrival, 0 if none.
function assignBeds(k, kinds, ids) {
  const freed = [];
  const push = (value) => {
    let i = freed.length;
    freed.push(value);
    while (i > 0 && freed[(i - 1) >> 1] > value) {
      freed[i] = freed[(i - 1) >> 1];
      i = (i - 1) >> 1;
    }
    freed[i] = value;
  };
  const pop = () => {
    const top = freed[0], last = freed.pop();
    let i = 0;
    while (2 * i + 1 < freed.length) {
      let c = 2 * i + 1;
      if (c + 1 < freed.length && freed[c + 1] < freed[c]) c++;
      if (freed[c] >= last) break;
      freed[i] = freed[c];
      i = c;
    }
    if (freed.length) freed[i] = last;
    return top;
  };
  let unused = 1, head = 0;
  const line = [], order = [], gone = new Set(), bed = new Map();
  for (let i = 0; i < kinds.length; i++) {
    const p = ids[i];
    if (kinds[i] === "A") {
      order.push(p);
      if (freed.length) bed.set(p, pop());
      else if (unused <= k) bed.set(p, unused++);
      else line.push(p);
      continue;
    }
    if (!bed.has(p)) {
      gone.add(p);
      continue;
    }
    while (head < line.length && gone.has(line[head])) head++;
    if (head < line.length) bed.set(line[head++], bed.get(p));
    else push(bed.get(p));
  }
  return order.map((p) => bed.get(p) || 0);
}

const kinds = [], ids = [];
for (let i = 0; i < Number(data[1]); i++) {
  kinds.push(data[2 + 2 * i]);
  ids.push(Number(data[3 + 2 * i]));
}
console.log(assignBeds(Number(data[0]), kinds, ids).join(" "));
