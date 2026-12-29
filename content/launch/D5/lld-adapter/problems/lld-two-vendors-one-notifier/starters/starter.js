class Notifier {
  send(to, text) {
    throw new Error("write send in your class");
  }
}

class SmsVendor {
  constructor(log) {
    Object.assign(this, { log, known: new Set(), trouble: "", left: 0, tickets: 0 });
  }

  submit(text, numbers) {
    this.log.push(`submit:${text}:${numbers.join(",")}`);
    if (this.left > 0) {
      this.left--;
      return this.trouble === "busy" ? -2 : -7;
    }

    return numbers.every((n) => this.known.has(n)) ? ++this.tickets : -1;
  }
}

class ChatError extends Error {
  constructor(code) {
    super(code);
    this.code = code;
  }
}

class ChatVendor {
  constructor(log) {
    Object.assign(this, { log, known: new Set(), trouble: "", left: 0, sessions: 0 });
  }

  open(user) {
    this.log.push(`open:${user}`);
    if (!this.known.has(user)) throw new ChatError("no-user");
    return ++this.sessions;
  }

  push(session, text) {
    this.log.push(`push:${session}:${text}`);
    if (this.left > 0) {
      this.left--;
      throw new ChatError(this.trouble === "busy" ? "slow-down" : "line-cut");
    }
  }

  close(session) {
    this.log.push(`close:${session}`);
  }
}

class SmsNotifier extends Notifier {
  constructor(vendor) {
    super(); // TODO
  }

  send(to, text) {
    return "";
  }
}

class ChatNotifier extends Notifier {
  constructor(vendor) {
    super();
  }

  send(to, text) {
    return "";
  }
}

class AlertDesk {
  addNotifier(notifier) {}
  alert(to, text) {
    return "";
  }
}

// ---- The program around your classes. ----
class LetterBox extends Notifier {
  constructor(log) {
    super();
    this.log = log;
  }

  send(to, text) {
    this.log.push(`letter:${to}:${text}`);
    return text.length <= 10 ? "sent" : "failed";
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const log = [];
let desk, vendors;
const startAgain = () => {
  log.length = 0;
  desk = new AlertDesk();
  vendors = { sms: new SmsVendor(log), chat: new ChatVendor(log) };
};

startAgain();
for (const row of rows.slice(1)) {
  const [name, a, b, c] = row.trim().split(" ");
  if (name === "new") startAgain();
  else if (name === "add") {
    if (a === "sms") desk.addNotifier(new SmsNotifier(vendors.sms));
    else if (a === "chat") desk.addNotifier(new ChatNotifier(vendors.chat));
    else desk.addNotifier(new LetterBox(log));
  } else if (name === "know") vendors[a].known.add(a === "sms" ? "+91" + b : b);
  else if (name === "trouble") {
    vendors[a].trouble = b;
    vendors[a].left = Number(c);
  } else if (name === "alert") out.push(desk.alert(a, b));
  else {
    out.push(log.join(" ") || "-");
    log.length = 0;
  }
}

console.log(out.join("\n"));
