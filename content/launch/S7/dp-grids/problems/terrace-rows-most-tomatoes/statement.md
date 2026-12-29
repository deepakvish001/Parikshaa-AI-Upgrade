Pick one bed from every row of a grid so that the total is as large as possible.

There are `n` terraces, one below the other, each with `m` beds in a row. Bed `j` of terrace `i` holds `kg[i][j]` kilos of tomatoes.

- Pick **exactly one bed on every terrace**, from top to bottom.
- After bed `j`, on the next terrace you may pick only bed `j - 1`, `j` or `j + 1`.
- You may start at any bed of the top terrace.

**Return the most kilos you can collect.**

Write the function `mostKilos(kg)` (in Python and C: `most_kilos`) that returns this total.
