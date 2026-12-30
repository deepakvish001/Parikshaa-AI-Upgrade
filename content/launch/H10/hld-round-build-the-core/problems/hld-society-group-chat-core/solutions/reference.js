class Chat {
  constructor(push) {
    this.push = push;
    this.groups = new Map(); // name: { log, members, given }; message n at place n - 1 of the log
    this.awake = new Set();
  }

  group(name) {
    if (!this.groups.has(name)) this.groups.set(name, { log: [], members: new Map(), given: new Map() });
    return this.groups.get(name);
  }

  join(group, user) {
    const { log, members } = this.group(group);
    if (!members.has(user)) members.set(user, { got: log.length, read: log.length });
  }

  leave(group, user) {
    this.group(group).members.delete(user);
  }

  post(group, user, id, text) {
    const { log, members, given } = this.group(group);
    if (!members.has(user)) return 0;
    const key = `${user} ${id}`;
    if (given.has(key)) return given.get(key);
    const number = log.push({ user, text });
    given.set(key, number);
    for (const member of members.keys()) {
      if (member !== user && this.awake.has(member)) this.push(member, group, number, text);
    }
    return number;
  }

  /** The numbers of all messages by others above a mark. */
  above(log, user, mark) {
    return log.map((_, i) => i + 1).filter((n) => n > mark && log[n - 1].user !== user);
  }

  online(user) {
    this.awake.add(user);
    for (const name of [...this.groups.keys()].sort()) {
      const { log, members } = this.groups.get(name);
      if (!members.has(user)) continue;
      for (const n of this.above(log, user, members.get(user).got)) this.push(user, name, n, log[n - 1].text);
    }
  }

  offline(user) {
    this.awake.delete(user);
  }

  raise(user, group, number, marks) {
    const { log, members } = this.group(group);
    const member = members.get(user);
    if (member === undefined) return;
    for (const mark of marks) member[mark] = Math.max(member[mark], Math.min(number, log.length));
  }

  got(user, group, number) {
    this.raise(user, group, number, ["got"]);
  }

  read(user, group, number) {
    this.raise(user, group, number, ["got", "read"]);
  }

  unread(user) {
    const counts = {};
    for (const [name, { log, members }] of this.groups) {
      const count = members.has(user) ? this.above(log, user, members.get(user).read).length : 0;
      if (count > 0) counts[name] = count;
    }
    return counts;
  }
}

// ---- The program around your class: it plays the phones and the network. ----
function main() {
  const [, ...calls] = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const pushes = [];
  const chat = new Chat((user, group, number, text) => pushes.push([user, group, number, text]));
  const out = [];
  for (const call of calls) {
    const [kind, ...w] = call.split(" ");
    if (kind === "got" || kind === "read") w[2] = Number(w[2]);
    const answer = chat[kind](...w);
    if (kind === "post") {
      out.push(answer ? `${w[0]} ${answer}` : "refused");
      pushes.sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
    } else if (kind === "unread") {
      const counts = Object.keys(answer).sort().map((group) => `${group}=${answer[group]}`);
      out.push(`${w[0]} ${counts.join(" ") || "nothing"}`);
    }
    for (const push of pushes) out.push(`  to ${push.join(" ")}`);
    pushes.length = 0;
  }
  if (out.length > 0) console.log(out.join("\n"));
}

main();
