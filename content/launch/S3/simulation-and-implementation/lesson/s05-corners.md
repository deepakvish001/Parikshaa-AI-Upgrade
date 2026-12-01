A simulation that passes the sample can still fail at the edges. Before you submit, build a tiny test for every row of this table that applies:

| Corner | Ask yourself | Typical slip |
|---|---|---|
| First and last | Do the first step and the last element follow the same rule? | a loop that stops at n − 1 by mistake |
| Empty | n = 0, an empty command string, a queue that empties? | reading a line that is not there; printing nothing |
| Size 1 | 1 person, a 1 × 1 grid, a ring of 1 cell | a neighbour that is the cell itself |
| Equal values | 2 cells with the same count | the tie rule is not coded |
| Wrap-around | the clock passes 23:59, the ring passes cell n | a negative number before `%` |
| Big numbers | a total can pass 2·10^9 | an `int` that overflows silently |

The tie rule needs extra care. "Print the busiest cell" is not a full rule; the statement adds "if several, print the smallest" (or the first, or any). Scanning from small to large, a strict `>` keeps the first winner and `>=` keeps the last. Choose on purpose.

On a ring of n cells numbered from 0, a safe step left is `(i - 1 + n) % n`. The `+ n` keeps the value non-negative, because in both C++ and Java `-1 % n` is `-1`, not `n - 1`.
