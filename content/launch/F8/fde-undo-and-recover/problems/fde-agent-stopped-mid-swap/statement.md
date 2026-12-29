A customer swaps her sofa. The agent holds the new one, books a van, takes the money, prints the slip. In the middle of it the machine stops. When it is up again, nobody knows how far the agent came. Joseph starts the job from the beginning, and the customer pays twice.

But the agent keeps a **journal**. It writes a line before and after each call. **Write `recover(desk, journal, plan)`**, which runs after a restart and brings the job to a clean end.

`plan` is the list of steps in order: `{"step": "hold", "undo": True}`. With `"undo": False` the step can never be taken back. Steps run one after the other, never two at once.

`journal.lines()` returns the lines so far, `journal.add(step, at)` writes one more. `at` is one of these:

- `"start"`: the step is about to be called. `"done"`: it stands.
- `"undo"`: its undo is about to be called. `"undone"`: it does not stand.

If the last line of a step is `"start"` or `"undo"`, the step is **open**: the call may have arrived or not. There is at most one open step.

1. For an open step ask `desk.stands(step)` once. Write what you learn: `"done"` if it is `True`, `"undone"` if not. Do not ask about any other step: each question is a phone call.
2. If all steps stand, the job is finished. If a step with `"undo": False` stands, go **forward**: call `desk.do(step)` for all steps that do not stand, in the order of the plan. Otherwise go **back**: call `desk.undo(step)` for all steps that stand, the last one first.
3. Write the journal around each of these calls, as described above.

Return `"forward"` or `"back"`; a finished job is `"forward"`. The machine can stop again **during your function**, just before or just after a `do` or an `undo`. Then the program calls `recover` anew with the same journal.
