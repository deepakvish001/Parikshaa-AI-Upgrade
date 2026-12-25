Counting is almost over in the panchayat election. There are `n` candidates, and candidate `i` has `v[i]` votes so far. Exactly `u` slips are still in the box. Each slip will add one vote to one candidate, and nothing is known about who gets it.

A candidate **finishes alone in last place** if, after all `u` slips are counted, every other candidate has **strictly more** votes than this one. With only one candidate, that candidate is last.

**Count the candidates who can still finish alone in last place** for at least one way of filling in the remaining slips. Each candidate is checked separately.

Write the function `possibleLast(n, u, v)` (in Python and C: `possible_last`) that returns this count.
