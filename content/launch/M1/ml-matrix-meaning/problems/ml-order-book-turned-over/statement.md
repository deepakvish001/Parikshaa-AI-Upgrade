Return the transpose of a table and whether it equals the table itself.

In `book`, each **row** is a customer and each **column** a garment; a cell is the number of pieces ordered. We want one row per garment and one column per customer. If the old table is $B$ and the new one $C$, then for every $i$ and $j$

$$C_{ji} = B_{ij}$$

So row 1 becomes column 1. The new table is the **transpose**, written $B^{\top}$.

**Write `turn_over(book)`.** `book` is a whole-number array of shape `(m, k)`.

**Return two things:**

- the turned table, of shape `(k, m)`;
- `True` if it is **the same table** as `book` (same shape and the same number in every cell), otherwise `False`.

Do not change `book`. The surrounding program reads the cases and prints the results.
