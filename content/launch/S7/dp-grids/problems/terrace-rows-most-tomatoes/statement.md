Kiran's farm has `n` terraces, one below the other. Each terrace has `m` vegetable beds in a row, and bed `j` of terrace `i` holds `kg[i][j]` kilos of tomatoes. She picks **exactly one bed on every terrace**, from the top terrace to the bottom one. The path between terraces is narrow: if she picks bed `j` on one terrace, on the next one she may pick only bed `j - 1`, `j` or `j + 1`.

**Find the most kilos she can collect.** She may start at any bed of the top terrace.

Write the function `mostKilos(kg)` (in Python and C: `most_kilos`) that returns this total.
