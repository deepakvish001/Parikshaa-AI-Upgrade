There are `n` kinds of parts, each taking a fixed unknown number of minutes from `0` to `p - 1`. A ledger has `m` lines: line `i` gives how many parts of each kind job `i` had (numbers modulo the prime `p`) and the total time **modulo `p`**. **Find all suspect lines.**

- A line is a **suspect** if, after deleting just that line, some choice of minutes satisfies all the other lines.
- If the whole ledger already agrees, every line is a suspect.

Write the function `suspectLines(n, p, ledger)` (in Python and C: `suspect_lines`). `ledger[i]` holds the `n` numbers of line `i` and then its total. Return the line numbers (starting at 1) in increasing order.
