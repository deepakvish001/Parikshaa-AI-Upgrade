class Follower {
  constructor(term, log) {
    Object.assign(this, { term, log, commit: 0 });
  }

  append(t, prev, prevTerm, entries, commit) {
    if (t < this.term) return [this.term, false, 0];
    this.term = t;
    const { log } = this;
    if (prev > 0 && (log.length < prev || log[prev - 1][0] !== prevTerm)) return [this.term, false, 0];
    entries.forEach((entry, k) => {
      const i = prev + k;
      if (i < log.length && log[i][0] !== entry[0]) log.splice(i);
      if (i === log.length) log.push(entry);
    });
    const match = prev + entries.length;
    this.commit = Math.max(this.commit, Math.min(commit, match));
    return [this.term, true, match];
  }
}

class Leader {
  constructor(term, log, n) {
    Object.assign(this, { term, log, n, commit: 0, over: false });
    // By the follower's number; place 0 is not used.
    this.next = Array(n).fill(log.length + 1);
    this.match = Array(n).fill(0);
  }

  reply(f, t, ok, match) {
    if (t > this.term) {
      this.over = true;
      return;
    }
    if (!ok) {
      this.next[f] = Math.max(this.next[f] - 1, this.match[f] + 1);
      return;
    }
    this.match[f] = Math.max(this.match[f], match);
    this.next[f] = this.match[f] + 1;
    for (let place = this.log.length; place > this.commit && this.log[place - 1][0] === this.term; place--) {
      const have = 1 + this.match.filter((m) => m >= place).length;
      if (2 * have > this.n) {
        this.commit = place;
        return;
      }
    }
  }
}

// ---- The program around your classes. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const [n, most] = lines[1].split(" ").map(Number);
  const servers = lines.slice(2, 2 + n).map((line, i) => {
    const [first, ...rest] = line.split(" ");
    const log = rest.map((e) => e.split(":")).map(([term, ball]) => [Number(term), ball]);
    return i === 0 ? new Leader(Number(first), log, n) : new Follower(Number(first), log);
  });
  const leader = servers[0];
  const waiting = [];
  const out = [];
  for (const line of lines.slice(2 + n)) {
    const [kind, x] = line.split(" ");
    if (kind === "ball" || kind === "send") {
      if (leader.over) {
        out.push("no leader");
      } else if (kind === "ball") {
        leader.log.push([leader.term, x]);
        out.push(`ball at ${leader.log.length}`);
      } else {
        const prev = leader.next[Number(x)] - 1;
        const prevTerm = prev > 0 ? leader.log[prev - 1][0] : 0;
        const entries = leader.log.slice(prev, prev + most);
        waiting.push({ source: 0, to: Number(x), body: [leader.term, prev, prevTerm, entries, leader.commit] });
        out.push(`to ${x}: prev ${prev} term ${prevTerm}, entries ${entries.length}, commit ${leader.commit}`);
      }
      continue;
    }
    if (waiting.length === 0) {
      out.push("no message");
      continue;
    }
    const place = Number(x) % waiting.length;
    const { source, to, body } = kind === "copy" ? waiting[place] : waiting.splice(place, 1)[0];
    if (kind === "lose") {
      out.push(`lost from ${source} to ${to}`);
    } else if (to > 0) {
      const [t, prev, prevTerm, entries, commit] = body;
      const f = servers[to];
      const answer = f.append(t, prev, prevTerm, [...entries], commit);
      const [term, ok, match] = answer;
      waiting.push({ source: to, to: 0, body: answer });
      out.push(`${to}: ${ok ? "yes" : "no"} ${match} term ${term}, length ${f.log.length}, commit ${f.commit}`);
    } else if (leader.over) {
      out.push("no leader");
    } else {
      leader.reply(source, ...body);
      out.push(leader.over ? "leader over" : `from ${source}: leader commit ${leader.commit}`);
    }
  }
  servers.forEach(({ commit, log }, i) => out.push([`log ${i} commit ${commit}`, ...log.map(([t, ball]) => `${t}:${ball}`)].join(" ")));
  console.log(out.join("\n"));
}

main();
