function combineReducers(reducers) {
  const keys = Object.keys(reducers);
  return (state, action) => {
    const next = {};
    let changed = state === undefined;
    for (const key of keys) {
      const before = state === undefined ? undefined : state[key];
      next[key] = reducers[key](before, action);
      if (next[key] !== before) changed = true;
    }
    return changed ? next : state;
  };
}

function createStore(reducer) {
  let state = reducer(undefined, { type: "@@init" });
  const listeners = [];
  return {
    getState: () => state,
    dispatch(action) {
      const next = reducer(state, action);
      if (next === state) return;
      state = next;
      for (const entry of listeners.slice()) if (entry.on) entry.listener();
    },
    subscribe(listener) {
      const entry = { listener, on: true };
      listeners.push(entry);
      return () => {
        if (!entry.on) return;
        entry.on = false;
        listeners.splice(listeners.indexOf(entry), 1);
      };
    },
  };
}

const rows = require("fs").readFileSync(0, "utf8").split("\n");
const q = Number(rows[0].split(" ")[1]);
const names = rows[1].split(" ");
const slice = (route) => (state = 0, action) => {
  if (action.type === "ALL") return state + action.value;
  if (action.route !== route) return state;
  if (action.type === "ADD") return state + action.value;
  if (action.type === "SET") return action.value;
  return state;
};
const reducers = {};
for (const name of names) reducers[name] = slice(name);
const store = createStore(combineReducers(reducers));
const out = [];
const removers = new Map();
let seen = store.getState();

function join(x, kind, other) {
  let done = false;
  const listener = () => {
    const state = store.getState();
    let total = 0;
    for (const name of names) total += state[name];
    out.push(x + " " + total);
    if (kind === "once") removers.get(x)();
    else if (kind === "drop") {
      if (removers.has(other)) removers.get(other)();
    } else if (kind === "join" && !done) {
      done = true;
      join(other, "plain");
    }
  };
  removers.set(x, store.subscribe(listener));
}

for (let i = 2; i < 2 + q; i++) {
  const w = rows[i].split(" ");
  if (w[0] === "add") store.dispatch({ type: "ADD", route: w[1], value: Number(w[2]) });
  else if (w[0] === "set") store.dispatch({ type: "SET", route: w[1], value: Number(w[2]) });
  else if (w[0] === "all") store.dispatch({ type: "ALL", value: Number(w[1]) });
  else if (w[0] === "sub") join(w[1], w[2], w[3]);
  else if (w[0] === "unsub") {
    if (removers.has(w[1])) removers.get(w[1])();
  } else {
    const state = store.getState();
    out.push(names.map((n) => state[n]).join(" ") + (state === seen ? " same" : " new"));
    seen = state;
  }
}
console.log(out.join("\n"));
