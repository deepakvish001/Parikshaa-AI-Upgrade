On sports day the school has `k` houses, numbered `0` to `k - 1`. Each child belongs to one house. A new child who has no house yet is written as `-1`.

A computer model should not read the house number as an amount: house 3 is not "three times" house 1. So we give every child a **row of `k` places**, one place for each house. The place of the child's own house holds 1, and all other places hold 0.

With `k = 4`, house `2` becomes `0 0 1 0`. Such a row is called **one-hot**: only one place is "on". A child with house `-1` gets a row with only zeros.

$$B_{ij} = 1 \text{ if } h_i = j, \text{ otherwise } B_{ij} = 0$$

Here $h_i$ is the house of child $i$, and $B_{ij}$ is the number in row $i$ and column $j$ of the table.

**New idea: indexing with arrays.** `T[r, c]` can take two arrays of whole numbers. It then means the cells `(r[0], c[0])`, `(r[1], c[1])` and so on, all together. So `T[np.array([0, 1]), np.array([5, 3])] = 9` writes 9 into just two cells: row 0, column 5 and row 1, column 3.

**Write `badge_table(houses, k)`.** `houses` is an array of `n` whole numbers and `k` is the number of houses. Return the table of 0 and 1, with shape `(n, k)`. Some houses may have no child at all; their columns stay in the table.

The program around your function reads the cases and prints the results.
