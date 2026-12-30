class Player {
  constructor(rates, length, low, high, calm) {
    // TODO: the settings, and what the player remembers
  }

  pick(now, top) {
    return 0;
  }

  got(now, kbits) {
  }
}

// ---- The program around your class: the clock and the network. ----
/** The ms at which a piece asked for at `now` has arrived whole. */
function arrival(net, now, kbits) {
  let bits = kbits * 1000;
  while (net.length > 1 && net[1].at <= now) net.shift();
  while (net.length > 1 && bits > (net[1].at - now) * net[0].kbps) {
    bits -= (net[1].at - now) * net[0].kbps;
    now = net[1].at;
    net.shift();
  }

  return now + Math.ceil(bits / net[0].kbps);
}

function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const [secs, low, high, calm] = lines[1].split(" ").map(Number);
  const rates = lines[2].split(" ").map(Number);
  const player = new Player([...rates], secs * 1000, low, high, calm);
  const net = [];
  const out = [];
  let now = 0;
  for (const line of lines.slice(3)) {
    const [kind, ...rest] = line.split(" ");
    const [a, b] = rest.map(Number);
    if (kind === "net") {
      net.push({ at: a, kbps: b });
      continue;
    }

    now += a;
    const quality = player.pick(now, b);
    out.push(`${now} ${quality}`);
    const kbits = rates[quality] * secs;
    now = arrival(net, now, kbits);
    player.got(now, kbits);
  }

  console.log(out.join("\n"));
}

main();
