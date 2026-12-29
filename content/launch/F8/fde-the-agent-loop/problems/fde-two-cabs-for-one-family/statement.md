A tour operator's agent books what the customer has agreed to. On Sunday its server was restarted in the middle, and after the start the agent went on. On Monday two cabs stood in front of one family's hotel, and both drivers wanted their money.

**Write `run_steps(steps, journal, desk)`.** `steps` is a list of `{"tool": name, "args": {...}}`, done in order. The program can end at any moment: a `Crash` is raised, do not catch it. Then `run_steps` is called again, with the same steps, and has only the journal.

- `journal.entries()` returns all entries written so far, in order; `journal.add(entry)` writes one dict. What is written stays.
- `desk.do(tool, args, ref)` does the step at the supplier and returns the result, a dict. `ref` is a text of yours that the supplier keeps with the booking. The crash can come **before** the supplier did it, or **after** he did it but before you got the result.
- `desk.kind(tool)` tells what the supplier can do:

| Kind | What it means |
|---|---|
| `"read"` | only looks something up; doing it again hurts nobody |
| `"key"` | with a `ref` that he has seen for this tool, he books nothing and returns the first result |
| `"find"` | books again each time, but `desk.find(tool, ref)` returns the result of the booking with this `ref`, or `None` |
| `"blind"` | books again each time, and nobody can tell you |

Return a list with one entry for each step: `{"result": ...}`, or `{"unsure": True}` for a blind step that was begun and whose result never came. A person will phone the supplier; do not do it again, and **go on with the next steps**.

Rules: a step whose result you had written down is never done again, not even a read, for the customer has agreed to **that** price. Two steps can have the same tool and the same args and are still two: a big family may want two cabs. Nothing may be booked twice for one step.
