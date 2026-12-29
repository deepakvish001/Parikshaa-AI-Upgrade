For a trip near the border in Ladakh an agent first writes a plan. The jeep may only be booked when the permit is there, the camp when the jeep is. Last week the permit was refused, and the agent still booked jeep, guide and camp, because it simply went down its list.

**Write `run_plan(parts, desk, hands)`.** Each part is `{"name": ..., "needs": [...], "after": [...]}`:

- `needs`: every part named here must be **done** first.
- `after`: every part named here must be **over** first, that is done, failed or blocked. The price sheet comes after everything, whatever happened.

A part with a need that failed or is blocked is itself **blocked**, at once, and never runs.

Work in rounds. In each round take the parts that can start now, in the order of the plan, at most `hands` of them, and call `desk.run(names)` once. It returns a dict `{name: True or False}`, done or failed. When nothing can start, stop. What is left then is **stuck**: parts that wait for each other, or for a part that is not in the plan.

Return a dict with an entry for each part: `{"is": "done"}`, `{"is": "failed"}`, `{"is": "stuck"}` or `{"is": "blocked", "because": [...]}`. `because` holds the names of all **failed** parts that this one needs, directly or through other parts' `needs`, sorted.
