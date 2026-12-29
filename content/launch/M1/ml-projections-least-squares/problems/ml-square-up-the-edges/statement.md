Turn the columns of a table into columns of length 1, at right angles, dropping those that add no new direction.

Go through the columns left to right, never changing their order. For a column $a$:

- Take away its shadow on each clean column kept so far. Call the rest $r$.
- If $\|r\| \le 10^{-9} \cdot \|a\|$, the column is **dropped**. A column of zeros is dropped too.
- Otherwise the new clean column is $r / \|r\|$; it keeps the direction of $r$, so its sign is fixed.

**Write `square_up(edges)`.** `edges` is a float array of shape `(m, n)`.

**Return the clean columns as an array of shape `(m, r)`, and the list of the `r` kept column numbers, counted from 0.** If all are dropped, `r` is 0.

One column can be a million times longer than its neighbour, so every column is judged only against **its own** length.

Ready functions such as `np.linalg.qr` are allowed, but that one drops no column and chooses its own signs. The surrounding program reads the cases and prints the results.
