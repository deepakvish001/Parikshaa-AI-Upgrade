The panchayat of a village keeps a register of surnames. It starts empty. `q` things happen one after another:

- `add s`: the surname `s` is written into the register. It may already be there.
- `ask s`: someone reads out the letters `s`.

**For each `ask`, say what `s` is at that moment.** Print `FULL` if `s` itself is a surname in the register. If it is not, print `START` if some surname in the register begins with `s`. Otherwise print `NONE`.

Write the function `answerRegister(kinds, words)` (in Python and C: `answer_register`) that returns the answers for the `ask` lines.
