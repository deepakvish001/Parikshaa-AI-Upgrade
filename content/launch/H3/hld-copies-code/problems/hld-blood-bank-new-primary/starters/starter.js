class Group {
  constructor(names) {
    // TODO: the logs, who is up, the primary and its term
  }

  write(item) {
    return false;
  }

  copy(name, n) {
    return [];
  }

  crash(name) {
    return null;
  }

  back(name) {
    return null;
  }

  log() {
    return [];
  }
}

// ---- The program around your class. ----
const show = (items) => items.join(" ") || "-";

function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const names = lines[1].split(" ");
  const group = new Group([...names]);
  const up = new Set(names);
  let primary = names[0];
  const out = [];
  for (const line of lines.slice(2)) {
    const [kind, name, n] = line.split(" ");
    if (kind === "write") {
      out.push(group.write(name) ? "taken" : "refused");
    } else if (kind === "log") {
      out.push(`log ${show(group.log())}`);
    } else if (kind === "copy") {
      if (primary === null || name === primary || !up.has(name)) out.push("skipped");
      else out.push(`${name} drops ${show(group.copy(name, Number(n)))}`);
    } else {
      const down = kind === "crash";
      if (down) up.delete(name);
      else up.add(name);
      const result = down ? group.crash(name) : group.back(name);
      let text = `${name} ${down ? "down" : "up"}`;
      if (result !== null) {
        primary = result[0];
        text += `, primary ${primary ?? "none"}, lost ${show(result[1])}`;
      }
      out.push(text);
    }
  }

  console.log(out.join("\n"));
}

main();
