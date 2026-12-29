Classify the shape of a quadratic form as one of six words.

A push `x` has `n` numbers $x_i$, which may be negative. The work it needs is

$$\text{work}(x) = \sum_{i=0}^{n-1} \sum_{j=0}^{n-1} x_i \cdot M_{ij} \cdot x_j$$

`M` is an `n × n` table in which $M_{ij}$ and $M_{ji}$ are **not always equal**.

Over all pushes of length 1, call the largest work `high` and the smallest `low`:

- `bowl`: `low` is positive;
- `valley`: `low` is 0 and `high` is positive;
- `flat`: both are 0;
- `ridge`: `high` is 0 and `low` is negative;
- `peak`: `high` is negative;
- `saddle`: `low` is negative and `high` is positive.

**Write `shape_of(M)`.** `M` is an `n × n` float array.

**Return one of the six words.**

Count `low` or `high` as 0 when its size is at most `0.000001`. In every test each is either exactly 0 or at least `0.001` in size.

The surrounding program reads the cases and prints the words.
