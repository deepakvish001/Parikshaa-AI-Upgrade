A small radio app describes every listener and every song with the same `d` numbers (how much tabla, how much flute, how fast, and so on). The match of listener $i$ and song $j$ is the cosine between row $x_i$ and row $y_j$: their dot product divided by both lengths.

$$S_{ij} = \frac{x_i \cdot y_j}{\|x_i\| \cdot \|y_j\|}$$

The program in the editor should make this table, and it runs without an error. But the team saw two strange things:

- Some matches are above 1, and a song played twice as loud gets another score.
- After the table is made, the stored numbers of listeners and songs are not the same as before.

**Find what is wrong and repair `match_table(x, y)`.** `x` is a float array of shape `(m, d)` and `y` one of shape `(k, d)`. Return the table of shape `(m, k)`. A row that holds only zeros matches everything with `0`. The inputs must stay exactly as they were.

The program around your function reads the cases, prints the table and checks that the inputs were kept.
