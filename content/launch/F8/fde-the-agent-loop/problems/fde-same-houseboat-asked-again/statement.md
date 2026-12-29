A tour operator in Kochi pays for each search in a houseboat owners' system. In one chat its planner agent asked for the same boat 61 times. Between two searches it often asked something else, so "is it the same as the last call?" did not catch it.

**Write `watch_calls(calls, changing, limit)`.** `calls` is the list of what the model asked for, in order: `{"tool": name, "args": {...}}`. Return a list of verdicts, one for each call:

- `"run"`: this same call was asked fewer than `limit` times before.
- `"warn"`: it was asked exactly `limit` times before. It does not run; the model is told that it already has the answer.
- `"stop"`: it was asked even more often. The agent ends here, so `"stop"` is the last verdict and later calls get none.

Two calls are **the same** when the tool and the args are the same. The order of fields never matters, at any depth, but the order inside a list does. Values are compared as JSON: `1`, `"1"` and `true` are three different things.

`changing` holds the names of the tools that change something, for example `hold_boat`. When such a call **runs**, old answers may be out of date. So the counts of all calls to **other** tools, those not in `changing`, start again from 0. The counts of the changing calls themselves are never set back; else the agent could hold the same boat all day.
