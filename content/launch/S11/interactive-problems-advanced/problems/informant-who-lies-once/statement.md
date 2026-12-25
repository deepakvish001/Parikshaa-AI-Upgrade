A vault code `x` is one of `1` to `n`. An informant knows it. `ask(m)` asks "is the code at most `m`?" and returns true or false.

The informant may give a **wrong answer at most once** for one vault, or never. He chooses when, and he may even decide the code while you ask, as long as all his answers but one are true for it. Asking the same thing again is allowed; it counts as a new question, and the one lie may be on it.

**Find the code.** At the end your value must be the only code still possible: there must be no other code for which at most one of the answers is wrong. For one vault you may call `ask` at most `26` times; one more call ends the program with `Too many questions`.

Write the function `findCode(n)` (in Python and C: `find_code`). The judge runs it once for each of `t` vaults.
