A honey farmer in Punjab looks at a meadow with `n` rows and `m` columns of square cells. Each cell has a value: flowers bring honey (a positive value), and thorns and wasps bring losses (a negative value).

She will build **one** electric fence. The fence runs along the sides of the cells, and it may also use the outer border of the meadow. The wire is one closed loop: it comes back to its start, and it never crosses or touches itself, not even at a corner of a cell. Each side of a cell used by the wire costs `w`.

Her profit is the sum of the values of all cells **inside** the loop, minus the cost of the wire.

**Find the largest profit.** She has already bought the generator, so she must build a loop with at least one cell inside, even if the profit is negative.

Write the function `bestLoop(n, m, w, value)` (in Python and C: `best_loop`) that returns this profit.
