A carpenter builds a frame with `n` joints. A small push moves joint $i$ by $x_i$; it may be negative. The work that the push $x$ needs is

$$\text{work}(x) = \sum_{i=0}^{n-1} \sum_{j=0}^{n-1} x_i \cdot M_{ij} \cdot x_j$$

where `M` is an `n × n` table. Negative work means that the frame gives way by itself. The table comes from his notebook, and $M_{ij}$ and $M_{ji}$ are **not always equal**.

Look at all pushes of length 1. Call the largest work among them `high` and the smallest `low`. They decide the shape of the frame:

- `bowl`: `low` is positive, every push needs work;
- `valley`: `low` is 0 and `high` is positive;
- `flat`: both are 0;
- `ridge`: `high` is 0 and `low` is negative;
- `peak`: `high` is negative;
- `saddle`: `low` is negative and `high` is positive.

**Write `shape_of(M)`.** `M` is an `n × n` float array. Return one of the six words.

A computer seldom gets an exact 0. Count `low` or `high` as 0 when its size is at most `0.000001`. In every test each of them is either exactly 0 or at least `0.001` in size.

The program around your function reads the cases and prints the words.
