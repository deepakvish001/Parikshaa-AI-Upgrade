const lines = require("fs").readFileSync(0, "utf8").split("\n");

function openShelf(items, log) {
  let at = 0;
  return {
    [Symbol.iterator]() {
      at = 0;
      let closed = false;
      log("open");
      return {
        next() {
          if (!closed && at < items.length) return { done: false, value: items[at++] };
          if (!closed) {
            closed = true;
            log(`finished ${at}`);
          }
          return { done: true, value: undefined };
        },
        return(value) {
          if (!closed) {
            closed = true;
            log(`stopped ${at}`);
          }
          return { done: true, value };
        },
      };
    },
  };
}

const q = Number(lines[0].split(" ")[1]);
const items = lines[1].trim().split(/\s+/).map(Number);
const out = [];
const shelf = openShelf(items, (text) => out.push(text));
for (let j = 0; j < q; j++) {
  const [cmd, word] = lines[2 + j].trim().split(/\s+/);
  const k = Number(word);
  let count = 0;
  let sum = 0;
  const receive = (x) => {
    count++;
    sum += x;
  };
  const pull = (it) => {
    const r = it.next();
    if (!r.done) receive(r.value);
  };
  if (cmd === "take") {
    let left = k;
    for (const x of shelf) {
      receive(x);
      if (--left === 0) break;
    }
  } else if (cmd === "first") {
    let a, b, c;
    if (k === 0) [] = shelf;
    else if (k === 1) [a] = shelf;
    else if (k === 2) [a, b] = shelf;
    else [a, b, c] = shelf;
    for (const x of [a, b, c]) if (x !== undefined) receive(x);
  } else if (cmd === "bad") {
    try {
      for (const x of shelf) {
        receive(x);
        if (x === k) throw new Error("bad item");
      }
    } catch (error) {
      if (error.message !== "bad item") throw error;
    }
  } else if (cmd === "all") {
    for (const x of [...shelf]) receive(x);
  } else if (cmd === "hand") {
    const it = shelf[Symbol.iterator]();
    for (let i = 0; i < k; i++) pull(it);
    it.return();
    it.return();
    pull(it);
  } else {
    const a = shelf[Symbol.iterator]();
    const b = shelf[Symbol.iterator]();
    for (let i = 0; i < k; i++) {
      pull(a);
      pull(b);
    }
    a.return();
    b.return();
  }
  out.push(`got ${count} ${sum}`);
}
console.log(out.join("\n"));
