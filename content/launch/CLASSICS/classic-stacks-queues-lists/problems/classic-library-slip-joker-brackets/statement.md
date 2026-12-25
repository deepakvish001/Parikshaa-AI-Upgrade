The librarian, Mr. Iyer, writes shelf codes as strings of brackets. On some slips the ink is smudged, and a smudge is written as `*`.

Each `*` may be read as `(`, as `)`, or as **nothing at all**. Every smudge is read on its own. The brackets balance when each `(` can be paired with its own `)` that comes after it, and no bracket is left over.

**For each slip, say whether some reading of its smudges gives balanced brackets.**

Write the function `canBalance(s)` (in Python and C: `can_balance`) for one slip.
