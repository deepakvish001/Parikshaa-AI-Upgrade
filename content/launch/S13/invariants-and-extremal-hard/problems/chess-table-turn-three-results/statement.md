**Find the smallest result table, read as one string in dictionary order, that can be reached by reversing 3-cycles.**

`n` players played one game for every pair, with no draws. The table has `n` rows of `n` characters: row `i`, column `j` is `1` if player `i` beat player `j`, else `0`. The diagonal is `0`.

One move picks players `x`, `y`, `z` where `x` beat `y`, `y` beat `z` and `z` beat `x`, and turns all three results around: now `y` beat `x`, `z` beat `y` and `x` beat `z`. Moves may repeat on the current table. Doing nothing is allowed.

The string is row 1, then row 2, and so on.

Write `smallestTable(n, table)` (in Python and C: `smallest_table`) that returns the rows of that table.
