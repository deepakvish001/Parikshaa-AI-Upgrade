Nandan Wholesale sells rice, sugar and oil to 300 small shops. Its new purchase agent was meant to "only look". On the first morning it called `get_fresh_quote`, and nine mills received a mail asking for a price. The name began with `get`, so nobody had thought of it as a write.

Now every tool is in a table, `kinds`, which says `"read"` or `"write"`. Reading is free. **A write needs the owner's yes.**

**Write `run_turn(calls, kinds, desk)`.** `calls` are the calls that the model wants to make in one turn, in order. Each is a dict with `id`, `tool` and `args`. You have:

- `desk.run(call)` makes the call and returns its result, a text.
- `desk.ask(call)` shows the call to the owner. It returns `"yes"`, `"no"`, or `None` when he has not answered yet.

Take the calls in order:

1. A tool whose kind is `"read"` runs at once. The owner is not asked.
2. Everything else is a write, **also a tool that is not in the table**. Ask, and run it only after a `"yes"`.
3. When the owner has not answered a write, that write waits, and **every later write of this turn waits too, without being asked**: it may depend on the first one. Later reads still run.

Return a list with one dict for each call, in the same order: `{"status": "done", "result": ...}`, `{"status": "refused"}` after a no, or `{"status": "waiting"}`.
