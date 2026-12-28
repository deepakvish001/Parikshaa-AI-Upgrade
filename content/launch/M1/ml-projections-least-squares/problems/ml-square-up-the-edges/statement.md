A carpenter's drawing program gets the edges of a crooked frame as arrows, one arrow in each **column** of a table. It wants a set of clean edges instead: every one of length 1, and each at a right angle to all the others.

It goes through the columns from left to right and never changes their order. For a column $a$:

- Take away everything that the clean edges kept so far already explain, that is, the shadow of $a$ on each of them. Call the rest $r$. It stands at a right angle to all of them.
- If $\|r\| \le 10^{-9} \cdot \|a\|$, the column brings no new direction and is **dropped**. A column of zeros is dropped too.
- Otherwise the new clean edge is $r / \|r\|$. It keeps the direction of $r$, so its sign is fixed.

**Write `square_up(edges)`.** `edges` is a float array of shape `(m, n)`. Return the clean edges as the columns of an array of shape `(m, r)`, and the list of the `r` column numbers that were kept, counted from 0. If all are dropped, `r` is 0.

Edges may be drawn in different units, so one column can be a million times longer than its neighbour. Every column is judged only against **its own** length.

Ready functions such as `np.linalg.qr` are allowed, but that one drops no column and chooses its own signs.

The program around your function reads the cases and prints the results.
