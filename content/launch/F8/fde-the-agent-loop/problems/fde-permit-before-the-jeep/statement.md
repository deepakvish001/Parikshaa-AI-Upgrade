Run the parts of a trip plan in the right order, and block every part whose need has failed.

For a trip near the border the permit was refused, and the agent still booked jeep, guide and camp.

**Write `run_plan(parts, desk, hands)`.** Each part is `{"name": ..., "needs": [...], "after": [...]}`:

- `needs`: every part named here must be **done** first.
- `after`: every part named here must be **over** first, that is done, failed or blocked.

A part with a need that failed or is blocked is itself **blocked**, at once, and never runs.

Work in rounds:

1. Take the parts that can start now, in the order of the plan, at most `hands` of them.
2. Call `desk.run(names)` once. It returns a dict `{name: True or False}`, done or failed.
3. When nothing can start, stop. What is left is **stuck**: parts that wait for each other, or for a part that is not in the plan.

**Return a dict with an entry for each part:** `{"is": "done"}`, `{"is": "failed"}`, `{"is": "stuck"}` or `{"is": "blocked", "because": [...]}`. `because` holds the names of all **failed** parts that this one needs, directly or through other parts' `needs`, sorted.
