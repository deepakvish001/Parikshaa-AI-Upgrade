Turn an array of house numbers into a one-hot table.

There are `k` houses, numbered `0` to `k - 1`. A child with no house yet is written as `-1`. A model must not read house 3, say, as "three times" house 1, so each child gets a **row of `k` places**: 1 at the child's own house and 0 everywhere else. Such a row is **one-hot**.

With `k = 4`, house `2` becomes `0 0 1 0`. A child with house `-1` gets a row of only zeros.

$$B_{ij} = 1 \text{ if } h_i = j, \text{ otherwise } B_{ij} = 0$$

Here $h_i$ is the house of child $i$, and $B_{ij}$ is the number in row $i$, column $j$.

**New idea: indexing with arrays.** `T[r, c]` can take two arrays of whole numbers, meaning the cells `(r[0], c[0])`, `(r[1], c[1])` and so on together. So `T[np.array([0, 1]), np.array([5, 3])] = 9` writes 9 into just two cells: row 0, column 5 and row 1, column 3.

**Write `badge_table(houses, k)`.** `houses` is an array of `n` whole numbers and `k` is the number of houses.

**Return the table of 0 and 1, with shape `(n, k)`.** A house with no child keeps its column. The surrounding program reads the cases and prints the results.
