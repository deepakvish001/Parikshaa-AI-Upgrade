At a wedding dinner `n` guests sit around one round table. Guest `i` belongs to the family `t[i]` (a lowercase letter) and has age `v[i]`. Guests are numbered in order around the table.

The host ties **exactly `k` ribbons** across the table. The rules are:

- A ribbon joins two guests of **different families**.
- A guest holds at most one ribbon.
- No two ribbons may cross each other.

A ribbon between guests `i` and `j` brings `v[i] × v[j]` points of joy.

**Find the largest total joy. If it is not possible to tie exactly `k` ribbons, print `-1`.**

Write the function `bestRibbons(t, v, k)` (in Python and C: `best_ribbons`) that returns it.
