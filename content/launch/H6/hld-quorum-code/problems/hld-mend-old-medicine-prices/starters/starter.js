class Reader {
  constructor(r, answer, mend) {
    // TODO: keep what you need
  }

  start(rid) {
  }

  reply(rid, node, version, price) {
  }

  close(rid) {
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const out = [];
  const answer = (rid, version, price) => out.push(`${rid} ${version === null ? "failed" : `answer ${price} v${version}`}`);
  const mend = (rid, node, version, price) => out.push(`${rid} mend ${node} to ${price} v${version}`);
  const reader = new Reader(Number(lines[1]), answer, mend);
  for (const line of lines.slice(2)) {
    const [kind, rid, ...rest] = line.split(" ");
    if (kind === "start") reader.start(rid);
    else if (kind === "close") reader.close(rid);
    else reader.reply(rid, ...rest.map(Number));
  }

  console.log(out.join("\n"));
}

main();
