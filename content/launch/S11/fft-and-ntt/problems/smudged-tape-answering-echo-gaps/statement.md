Two radio operators play call and answer in morse. The tape of their game has `n` places. Each place holds a dot `.`, a dash `-`, or `?` where the ink has faded.

In a game with **gap** `p`, the mark at place `i + p` must be the **opposite** of the mark at place `i` (a dot answers a dash, a dash answers a dot), for every `i` with `i + p ≤ n`.

A gap `p` from `1` to `n` is **possible** if every `?` can be replaced by a dot or a dash so that the whole tape obeys this rule.

**Find all possible gaps.**

Write the function `echoGaps(tape)` (in Python and C: `echo_gaps`) that returns the possible gaps in increasing order.
