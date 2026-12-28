A tailor keeps a book of orders. Each **row** is a customer and each **column** is a kind of garment; the number in the cell is how many pieces were ordered. The cutting master wants the same numbers the other way: one row for each garment and one column for each customer.

If the old table is $B$ and the new one is $C$, then for every row $i$ and column $j$

$$C_{ji} = B_{ij}$$

So row 1 of the old table becomes column 1 of the new one. The new table is called the **transpose** of the old one and is written $B^{\top}$.

**Write `turn_over(book)`.** `book` is a whole-number array of shape `(m, k)`. Return two things: the turned table, of shape `(k, m)`, and `True` if it is **the same table** as `book` (same shape and the same number in every cell), otherwise `False`. Do not change `book`.

The program around your function reads the cases and prints the results.
