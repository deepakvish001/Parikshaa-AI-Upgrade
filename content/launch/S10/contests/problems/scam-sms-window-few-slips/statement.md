An SMS company filters scam texts. A **rule** has `m` positions. Each position lists the letters that are **expected** there, for example `ae` means `a` or `e`.

Look at every window of `m` neighbouring letters of the text `s`. A **slip** is a position of the window whose letter is not among the expected letters of the same position of the rule. A window is **suspicious** if it has at most `k` slips.

**Count the suspicious windows, and find where the first one starts.** Positions of `s` are numbered from 1. If there is no suspicious window, both numbers are 0.

Write the function `findScams(k, rule, s)` (in Python and C: `find_scams`) that returns the count and the start.
