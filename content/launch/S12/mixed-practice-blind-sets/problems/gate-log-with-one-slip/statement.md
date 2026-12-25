The gate keeper of a fishing harbour writes one letter each time a boat passes the gate: `O` when a boat goes out, `I` when a boat comes in. The whole log is the string `s`.

A block of letters is a **proper trip log** if it has as many `O` as `I`, and, reading from its left end, the number of `I` never becomes larger than the number of `O`.

The keeper is sometimes careless. A block is **believable** if it is a proper trip log already, or becomes one after changing **at most one** of its letters (`O` to `I`, or `I` to `O`).

**Count the believable blocks.** A block is a non-empty run of neighbouring letters. Blocks at different places are counted separately, even if their letters are the same.

Write the function `cleanStretches(s)` (in Python and C: `clean_stretches`) that returns this count.
