A joinery records `m` jobs. There are `n` kinds of parts, and each kind takes a fixed number of minutes, a value from `0` to `p - 1` that nobody wrote down. Line `i` of the ledger says how many parts of each kind job `i` had (as numbers modulo the prime `p`) and the total time **modulo `p`**.

The owner suspects that **one line** was typed wrongly. A line is a **suspect** if, after deleting just that line, some choice of minutes satisfies all the other lines.

**Find all suspect lines.** (If the whole ledger already agrees, every line is a suspect.)

Write the function `suspectLines(n, p, ledger)` (in Python and C: `suspect_lines`). `ledger[i]` holds the `n` numbers of line `i` and then its total. Return the line numbers (starting at 1) in increasing order.
