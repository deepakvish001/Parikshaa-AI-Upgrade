There are books of `k` titles; title `i` has `c[i]` copies that look exactly the same. **All** the books go in one row. **For every title separately, count the different rows in which its copies are not all together**, each modulo `1000000007` (the remainder after dividing by it).

- Two rows are **different** if at some place they show different titles.
- The copies of a title are **together** if they stand in one unbroken block, with no other book between them.
- A single copy is always together.

Write the function `splitRows(c)` (in Python and C: `split_rows`) that returns the `k` counts in the order of the titles.
