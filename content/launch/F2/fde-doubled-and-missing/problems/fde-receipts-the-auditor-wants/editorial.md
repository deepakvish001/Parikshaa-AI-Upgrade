## Problem

**List the ranges of receipt numbers that no register of that booth explains.**

## Understand The Problem

You cannot select a row that is not there. You can only see that 2 neighbours stand too far apart. So the work is to get the right list of neighbours.

> **Note:** The cancelled receipts are in another table. If you miss them, Meenal accuses a booth that did everything right.

## Coming Up With The Solution

Booth E1 has receipts 101, 102 and 107, and 103 in the cancelled register. **Why this example?** One number is explained by the other table, and the hole that is left is longer than 1.

The full list is 101, 102, 103, 107. Look at each number and the next: 101 to 102 is 1, 102 to 103 is 1, 103 to 107 is 4. A step of more than 1 is a hole. It starts at 103 + 1 = 104, ends at 107 - 1 = 106, and has 107 - 103 - 1 = 3 numbers.

## Writing The Solution

`UNION`, not `UNION ALL`, gives each number once, though a reprint would do no harm here: its step is 0. `PARTITION BY booth_cd` keeps the numbering of each booth apart.

[[code-tabs]]

## Testing / Reflection

Check a booth with 1 receipt (no row), equal numbers in 2 booths, and a cancelled number at the end of the list. Tell Meenal the limit as well: a receipt lost after the largest number cannot be seen from this data. **Time complexity:** `O(n log n)` for the sort of `n` numbers.
