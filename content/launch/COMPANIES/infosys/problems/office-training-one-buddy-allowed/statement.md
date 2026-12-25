An office has `n` people. Person `1` is the head, and every other person `i` reports to one manager `p_i` with `p_i < i`. The manager and the direct report are **linked**.

The office sends some people to a workshop. Person `i` brings `w_i` points of value. So that work does not stop, a chosen person may be linked to **at most one** other chosen person. (A linked pair may go together; a chain of three may not.)

**Find the largest total value of a valid choice.**

Write the function `bestBatch(n, parent, w)` (in Python and C: `best_batch`) that returns it.
