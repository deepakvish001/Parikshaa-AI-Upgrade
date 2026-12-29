Find the most pearls a diver can collect on the way to the boat.

The reef is a grid with `r` rows and `c` columns. `#` is coral that cannot be entered; every other cell has a digit, its number of pearls. The diver starts at the **top left** cell and must finish at the **bottom right** cell. A move goes to a cell sharing a side. There are **at most `t` moves**, no cell is entered twice, and the dive ends on reaching the boat cell. Pearls of every cell on the route count, including the first and last.

**Return the largest number of pearls, or `-1` if the boat cannot be reached within `t` moves.**

Write the function `mostPearls(reef, t)` (in Python and C: `most_pearls`), where `reef` is the list of rows.
