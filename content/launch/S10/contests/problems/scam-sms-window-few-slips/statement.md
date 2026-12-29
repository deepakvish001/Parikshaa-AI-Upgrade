Count the places in a text where a pattern of letter sets matches with at most `k` mismatches.

- A **rule** has `m` positions. Each lists the letters **expected** there: `ae` means `a` or `e`.
- Look at every window of `m` neighbouring letters of the text `s`.
- A **slip** is a window position whose letter is not among the expected letters of the same rule position.
- A window is **suspicious** if it has at most `k` slips.

**Count the suspicious windows, and find where the first one starts.** Positions of `s` are numbered from 1. If there is none, both numbers are 0.

Write the function `findScams(k, rule, s)` (in Python and C: `find_scams`) that returns the count and the start.
