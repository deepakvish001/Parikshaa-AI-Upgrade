Sort an agent's log into four short lists that say **what is true now**.

Meena read "Van booked for Ravi" in a rental agent's log and told him so. Forty lines further down the agent had cancelled that van.

**Write `morning_report(log)`.** The entries are in the order they happened. Each has a `kind`:

- `"look"`: the agent only read something. Leave it out of the report.
- `"do"`: `{"kind": "do", "no": 4, "say": "Van booked for Ravi", "result": ...}`. `no` is the number of this step, `say` is the sentence for Meena.
- `"undo"`: `{"kind": "undo", "of": 4, "result": ...}`. The agent tried to take step `4` back. This can happen more than once.

`result` is `"ok"`, `"refused"` (nothing changed) or `"no answer"` (nobody knows whether it changed anything). A refused `do` also has a `why`.

**Return a dict with these four lists.** Every `do` is in exactly one of them, in the order of the `do` entries:

- `"done"`: it worked, and it still stands. An undo that was refused changes nothing.
- `"put_back"`: an undo of it was `"ok"`.
- `"refused"`: the `do` was refused. Write `say`, a space, and the reason in brackets: `"Lift booked for 5 pm (office closed)"`.
- `"check"`: the `do` or an undo of it got `"no answer"`, and no undo was `"ok"`.

A refused step is never undone, and after an undo that was `"ok"` the same step is not undone again.
