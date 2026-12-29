Repair `match_table(x, y)` so that it returns correct cosine similarities and leaves its inputs alone.

Every listener and song is described by the same `d` numbers. The match of listener $i$ and song $j$ is the cosine between row $x_i$ and row $y_j$:

$$S_{ij} = \frac{x_i \cdot y_j}{\|x_i\| \cdot \|y_j\|}$$

The program in your editor runs without an error, but:

- Some matches are above 1, and a song played twice as loud gets another score.
- After the table is made, the stored numbers of listeners and songs have changed.

**Find what is wrong and repair `match_table(x, y)`.** `x` is a float array of shape `(m, d)` and `y` of shape `(k, d)`.

**Return the table of shape `(m, k)`.** A row of only zeros matches everything with `0`. The inputs must stay exactly as they were.

The surrounding program reads the cases, prints the table and checks that the inputs were kept.
