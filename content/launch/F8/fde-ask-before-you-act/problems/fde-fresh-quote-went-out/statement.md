Run an agent's read calls at once, but make every write call wait for the owner's yes.

A wholesaler's agent was meant to "only look". It called `get_fresh_quote`, and nine mills received a mail asking for a price.

**Write `run_turn(calls, kinds, desk)`.**

- `calls`: the calls that the model wants to make in one turn, in order. Each is a dict with `id`, `tool` and `args`.
- `kinds`: a table that says `"read"` or `"write"` for a tool.
- `desk.run(call)` makes the call and returns its result, a text.
- `desk.ask(call)` shows the call to the owner. It returns `"yes"`, `"no"`, or `None` when he has not answered yet.

Take the calls in order:

1. A tool whose kind is `"read"` runs at once. The owner is not asked.
2. Everything else is a write, **also a tool that is not in the table**. Ask, and run it only after a `"yes"`.
3. When the owner has not answered a write, that write waits, and **every later write of this turn waits too, without being asked**. Later reads still run.

**Return a list with one dict for each call, in the same order:** `{"status": "done", "result": ...}`, `{"status": "refused"}` after a no, or `{"status": "waiting"}`.
