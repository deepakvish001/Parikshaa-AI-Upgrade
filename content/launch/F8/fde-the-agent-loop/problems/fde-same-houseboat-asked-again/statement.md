For each tool call of an agent, decide whether it runs, gets a warning or stops the agent.

A tour operator pays for each search. In one chat its agent asked for the same boat again and again, with other calls in between.

**Write `watch_calls(calls, changing, limit)`.**

- `calls`: what the model asked for, in order, each `{"tool": name, "args": {...}}`.
- `changing`: the names of the tools that change something, for example `hold_boat`.
- `limit`: how often the same call may run.

**Return a list of verdicts, one for each call:**

- `"run"`: this same call was asked fewer than `limit` times before.
- `"warn"`: it was asked exactly `limit` times before. It does not run.
- `"stop"`: it was asked even more often. The agent ends here: later calls get no verdict.

Two calls are **the same** when the tool and the args are the same. The order of fields never matters, at any depth, but the order inside a list does. Values are compared as JSON: `1`, `"1"` and `true` are three different things.

When a call to a changing tool **runs**, old answers may be out of date. The counts of all calls to **other** tools, those not in `changing`, then start again from 0. The counts of changing calls are never set back.
