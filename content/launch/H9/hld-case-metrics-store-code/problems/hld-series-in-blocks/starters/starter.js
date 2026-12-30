class Store {
  constructor(size, most) {
    // TODO: the series, and up to where blocks are shrunk
  }

  add(name, at, value) {
    return true;
  }

  shrink(before) {
    return 0;
  }

  total(name, start, end) {
    return { count: 0, sum: 0 };
  }

  alarm(name, limit, minutes, now) {
    return false;
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const store = new Store(...lines[1].split(" ").map(Number));
  const out = [];
  for (const line of lines.slice(2)) {
    const [what, ...w] = line.split(" ");
    const [name, ...rest] = w;
    const numbers = rest.map(Number);
    if (what === "add") {
      out.push(store.add(name, ...numbers) ? "stored" : "refused");
    } else if (what === "shrink") {
      out.push(store.shrink(Number(w[0])));
    } else if (what === "total") {
      const { count, sum } = store.total(name, ...numbers);
      out.push(`${count} ${sum}`);
    } else {
      out.push(store.alarm(name, ...numbers) ? "ring" : "quiet");
    }
  }

  console.log(out.join("\n"));
}

main();
