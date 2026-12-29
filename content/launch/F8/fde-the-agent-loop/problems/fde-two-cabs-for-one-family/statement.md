Run booking steps that can crash at any moment, and go on after a restart without booking anything twice.

A tour operator's agent was restarted in the middle of a booking, and two cabs came for one family.

**Write `run_steps(steps, journal, desk)`.** `steps` is a list of `{"tool": name, "args": {...}}`, done in order. At a crash a `Crash` is raised; do not catch it. Then `run_steps` is called again with the same steps and only the journal.

- `journal.entries()` returns all entries written so far, in order; `journal.add(entry)` writes one dict. What is written stays.
- `desk.do(tool, args, ref)` does the step at the supplier and returns the result, a dict. `ref` is your own text, kept with the booking. The crash can come **before** the supplier did it, or **after** he did it but before you got the result.
- `desk.kind(tool)` tells what the supplier can do:

| Kind | What it means |
|---|---|
| `"read"` | only looks something up; doing it again hurts nobody |
| `"key"` | with a `ref` that he has seen for this tool, he books nothing and returns the first result |
| `"find"` | books again each time, but `desk.find(tool, ref)` returns the result of the booking with this `ref`, or `None` |
| `"blind"` | books again each time, and nobody can tell you |

Rules:

1. Nothing may be booked twice for one step.
2. A step whose result you had written down is never done again, not even a read.
3. Two steps with the same tool and args are still two steps.
4. A blind step that was begun and whose result never came is unsure: do not do it again, and **go on with the next steps**.

**Return a list with one entry for each step:** `{"result": ...}`, or `{"unsure": True}` for an unsure step.
