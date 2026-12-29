Draw exactly `k` non-crossing ribbons between guests at a round table with the largest total value.

`n` guests sit around one round table, numbered in order around it. Guest `i` belongs to family `t[i]` (a lowercase letter) and has age `v[i]`.

- A ribbon joins two guests of **different families**.
- A guest holds at most one ribbon.
- No two ribbons may cross each other.
- A ribbon between guests `i` and `j` brings `v[i] × v[j]` points of joy.

**Return the largest total joy. If it is not possible to tie exactly `k` ribbons, print `-1`.**

Write the function `bestRibbons(t, v, k)` (in Python and C: `best_ribbons`) that returns it.
