/** True when all steps were finished in time. */
function handle(server, left) {
  const start = server.now();
  for (const [kind, what] of server.steps) {
    const rest = left - (server.now() - start);
    if (kind === "work") {
      if (what > rest) return false;
      server.work(what);
    } else {
      const given = rest - 2 * server.hop;
      if (given < 1 || !server.call(what, given)) return false;
    }
  }
  return server.now() - start <= left;
}

// ---- The program around your function. ----
class Server {
  #world;
  #clock;
  #lag;

  constructor(world, clock, lag, steps) {
    [this.#world, this.#clock, this.#lag] = [world, clock, lag];
    this.hop = world.hop;
    this.steps = steps;
  }

  now() {
    return this.#world.time + this.#clock;
  }

  work(need) {
    this.#world.time += need + this.#lag;
  }

  call(name, given) {
    const world = this.#world;
    world.time += world.hop;
    world.seen.push(`${name}:${given}`);
    const answer = handle(world.servers.get(name), given);
    world.time += world.hop;
    return answer;
  }
}

function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const world = { hop: Number(lines[1]), time: 0, servers: new Map(), seen: [] };
  const out = [];
  for (const line of lines.slice(2)) {
    const [kind, ...words] = line.split(" ");
    if (kind === "server") {
      const [name, clock, lag, ...steps] = words;
      const pairs = steps.map((s) => (/^\d+$/.test(s) ? ["work", Number(s)] : ["call", s]));
      world.servers.set(name, new Server(world, Number(clock), Number(lag), pairs));
    } else {
      const [left, name] = words;
      const begin = world.time;
      world.seen = [`${name}:${left}`];
      const answer = handle(world.servers.get(name), Number(left));
      out.push([answer ? "ok" : "late", world.time - begin, ...world.seen].join(" "));
    }
  }
  console.log(out.join("\n"));
}

main();
