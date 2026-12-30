class Chat {
  constructor(push) {
    this.push = push;
  }

  join(group, user) {
    // TODO
  }

  leave(group, user) {
  }

  post(group, user, id, text) {
    return 0;
  }

  online(user) {
  }

  offline(user) {
  }

  got(user, group, number) {
  }

  read(user, group, number) {
  }

  unread(user) {
    return {};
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
