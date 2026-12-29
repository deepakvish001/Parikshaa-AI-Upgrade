**Find the largest profit of one closed fence: the values inside minus the wire cost.** A meadow has `n` rows and `m` columns of cells, each with a value (positive or negative).

The fence runs along cell sides, and may use the outer border. It is **one** closed loop that never crosses or touches itself, not even at a cell corner. Each cell side used costs `w`.

Profit is the sum of values of all cells **inside** the loop minus the wire cost. You must build a loop with at least one cell inside, even if the profit is negative.

Write `bestLoop(n, m, w, value)` (in Python and C: `best_loop`) that returns this profit.
