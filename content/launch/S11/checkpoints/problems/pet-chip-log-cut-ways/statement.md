Count the ways to cut a string `t` into pieces that are each a beginning or an ending of the word `p`, modulo `1000000007`.

- `t` was written by a scanner as swipes one after another, with nothing between them.
- Each swipe records a **beginning** or an **ending** of `p`, in normal letter order, at least one letter; the whole word is possible too.
- A **reading** of `t` is a way to cut it so that every piece is a beginning or an ending of `p`.
- Two readings are different if their sets of cut places differ. A piece that is both a beginning and an ending does not make two readings.

Write the function `countCuts(p, t)` (in Python and C: `count_cuts`). **Return the number of readings.**
