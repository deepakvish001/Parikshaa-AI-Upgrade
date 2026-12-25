A librarian has books of `k` titles. Title `i` has `c[i]` copies, and copies of one title look exactly the same. She puts **all** the books in one row on a long shelf. Two rows are **different** if at some place they show different titles.

The copies of a title are **together** if they stand in one unbroken block, with no other book between them. A single copy is always together.

**For every title separately, count the different rows in which its copies are not all together.** Print each count modulo `1000000007` (the remainder after dividing by it).

Write the function `splitRows(c)` (in Python and C: `split_rows`) that returns the `k` counts in the order of the titles.
