class Router {
  constructor(n, quiet) {
    // TODO: what do you remember about shops and replicas?
  }

  wrote(shop, number) {
  }

  report(now, replica, number) {
  }

  read(now, shop) {
    return 0;
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const router = new Router(...lines[1].split(" ").map(Number));
  let writes = 0;
  const out = [];
  for (const line of lines.slice(2)) {
    const [kind, now, ...rest] = line.split(" ");
    if (kind === "write") {
      writes += 1;
      router.wrote(rest[0], writes);
    } else if (kind === "report") {
      router.report(Number(now), ...rest.map(Number));
    } else {
      const server = router.read(Number(now), rest[0]);
      out.push(`${rest[0]} ${server ? `replica ${server}` : "primary"}`);
    }
  }

  console.log(out.join("\n"));
}

main();
