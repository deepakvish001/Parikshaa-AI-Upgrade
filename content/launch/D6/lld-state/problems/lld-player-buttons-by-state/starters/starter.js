// Every state has: name(), press(player), skip(player), hold(player)
class PlayerState {
  name() {
    throw new Error("write name in your class");
  }

  press(player) {
    throw new Error("write press in your class");
  }

  skip(player) {
    throw new Error("write skip in your class");
  }

  hold(player) {
    throw new Error("write hold in your class");
  }
}

class StoppedState extends PlayerState {
  name() {
    return "stopped";
  }

  press(player) {} // TODO: the buttons of every state, and the player
  skip(player) {}
  hold(player) {}
}

class PlayingState extends PlayerState {
  name() {
    return "playing";
  }

  press(player) {}
  skip(player) {}
  hold(player) {}
}

class PausedState extends PlayerState {
  name() {
    return "paused";
  }

  press(player) {}
  skip(player) {}
  hold(player) {}
}

class HeldState extends PlayerState {
  constructor(before) {
    super();
  }

  name() {
    return "held";
  }

  press(player) {}
  skip(player) {}
  hold(player) {}
}

class Player {
  constructor(tracks) {}
  press() {}
  skip() {}
  hold() {}
  tracks() {
    return 0;
  }

  track() {
    return 0;
  }

  setTrack(number) {}
  state() {
    return null;
  }

  setState(state) {}
  show() {
    return "";
  }
}

// ---- The program around your classes. ----
class AdState extends PlayerState {
  constructor(skips, before) {
    super();
    this.skips = skips;
    this.before = before;
  }

  name() {
    return "ad";
  }

  press(player) {}
  skip(player) {
    this.skips -= 1;
    if (this.skips === 0) player.setState(this.before);
  }

  hold(player) {
    player.setState(new HeldState(this));
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const players = new Map();
const out = [];
for (const row of rows.slice(1)) {
  const [name, who, extra] = row.trim().split(" ");
  if (name === "player") {
    players.set(who, new Player(Number(extra)));
    continue;
  }

  const player = players.get(who);
  if (name === "ad") player.setState(new AdState(Number(extra), player.state()));
  else player[name]();
  out.push(player.show());
}

console.log(out.join("\n"));
