For each question, say whether the letters `s` are a surname, only the start of one, or neither.

The register starts empty. There are `q` events:

- `add s`: the surname `s` is written into the register. It may already be there.
- `ask s`: say what `s` is at that moment.

**For each `ask`, print `FULL` if `s` itself is a surname in the register. If not, print `START` if some surname begins with `s`. Otherwise print `NONE`.**

Write the function `answerRegister(kinds, words)` (in Python and C: `answer_register`) that returns the answers for the `ask` lines.
