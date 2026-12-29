After a restart, bring a half-done job to a clean end: finish it, or take everything back.

The machine stopped while the agent swapped a customer's sofa. The job was started from the beginning, and she paid twice. But the agent keeps a **journal**: a line before and after each call.

**Write `recover(desk, journal, plan)`.**

- `plan`: the steps in order, each `{"step": "hold", "undo": True}`. With `"undo": False` the step can never be taken back. Steps ran one after the other.
- `journal.lines()` returns the lines so far. `journal.add(step, at)` writes one more. `at` is one of these:
  - `"start"`: the step is about to be called. `"done"`: it stands.
  - `"undo"`: its undo is about to be called. `"undone"`: it does not stand.

If the last line of a step is `"start"` or `"undo"`, the step is **open**: the call may have arrived or not. There is at most one open step.

1. For an open step ask `desk.stands(step)` once. Write what you learn: `"done"` if it is `True`, `"undone"` if not. Do not ask about any other step.
2. If all steps stand, the job is finished.
3. If a step with `"undo": False` stands, go **forward**: call `desk.do(step)` for all steps that do not stand, in the order of the plan.
4. Otherwise go **back**: call `desk.undo(step)` for all steps that stand, the last one first.
5. Write the journal before and after each of these calls, as described above.

The machine can stop again **during your function**, just before or just after a `do` or an `undo`. Then `recover` is called anew with the same journal.

**Return `"forward"` or `"back"`.** A finished job is `"forward"`.
